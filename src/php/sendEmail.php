<?php
// Endpoint de contato. Não exibe erros na resposta (evita vazar dados); registra no log.
ini_set('display_errors', '0');
error_reporting(E_ALL);
header('Content-Type: application/json; charset=utf-8');

require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

function respond(int $status, string $message): void
{
    http_response_code($status);
    echo json_encode(['message' => $message]);
    exit;
}

// Credenciais: config.php (fora do versionamento) com fallback para variáveis de ambiente.
$config = file_exists(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : [];
$smtpHost = $config['smtp_host'] ?? getenv('SMTP_HOST') ?: 'smtp.hostinger.com';
$smtpUser = $config['smtp_user'] ?? (getenv('SMTP_USER') ?: '');
$smtpPass = $config['smtp_pass'] ?? (getenv('SMTP_PASS') ?: '');
$smtpPort = (int) ($config['smtp_port'] ?? (getenv('SMTP_PORT') ?: 465));
$mailTo   = $config['mail_to'] ?? (getenv('MAIL_TO') ?: $smtpUser);

if ($smtpUser === '' || $smtpPass === '') {
    error_log('sendEmail: credenciais SMTP ausentes (config.php ou variáveis de ambiente).');
    respond(500, 'Configuração de e-mail indisponível.');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, 'Método não permitido.');
}

$data = json_decode(file_get_contents('php://input'), true) ?: [];

// Honeypot: campo invisível que só bot preenche. Finge sucesso e não envia nada.
if (trim((string) ($data['website'] ?? '')) !== '') {
    respond(200, 'E-mail enviado com sucesso!');
}

// Rate limit simples por IP (arquivo em /tmp): até 5 envios a cada 10 min.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = sys_get_temp_dir() . '/contact_rl_' . md5($ip);
$now = time();
$hits = array_filter(
    (array) json_decode((string) @file_get_contents($rlFile), true),
    fn($t) => is_int($t) && $t > $now - 600
);
if (count($hits) >= 5) {
    respond(429, 'Muitas mensagens em pouco tempo. Tente novamente mais tarde.');
}

$nome = trim(htmlspecialchars($data['nome'] ?? ''));
$email = filter_var(trim($data['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$mensagem = trim(htmlspecialchars($data['mensagem'] ?? ''));

if ($nome === '' || $email === '' || $mensagem === '') {
    respond(422, 'Todos os campos são obrigatórios.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, 'E-mail inválido.');
}

if (mb_strlen($nome) > 120 || mb_strlen($mensagem) > 5000) {
    respond(422, 'Conteúdo muito longo.');
}

$mail = new PHPMailer(true);
try {
    $mail->CharSet = 'UTF-8';
    $mail->isSMTP();
    $mail->Host = $smtpHost;
    $mail->SMTPAuth = true;
    $mail->Username = $smtpUser;
    $mail->Password = $smtpPass;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port = $smtpPort;

    $mail->setFrom($smtpUser, 'Formulário de Contato');
    $mail->addAddress($mailTo);
    $mail->addReplyTo($email, html_entity_decode($nome, ENT_QUOTES, 'UTF-8'));

    $mail->isHTML(true);
    $mail->Subject = 'Contato do Site — ' . html_entity_decode($nome, ENT_QUOTES, 'UTF-8');
    $mail->Body = "<h1>Novo Contato</h1>
                   <p><strong>Nome:</strong> $nome</p>
                   <p><strong>E-mail:</strong> $email</p>
                   <p><strong>Mensagem:</strong><br>" . nl2br($mensagem) . "</p>";

    $mail->send();
    $hits[] = $now;
    @file_put_contents($rlFile, json_encode(array_values($hits)), LOCK_EX);
    respond(200, 'E-mail enviado com sucesso!');
} catch (Exception $e) {
    error_log('sendEmail: falha ao enviar — ' . $mail->ErrorInfo);
    respond(500, 'Não foi possível enviar a mensagem. Tente novamente mais tarde.');
}
