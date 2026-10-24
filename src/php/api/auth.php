<?php
// Autenticação do painel: ?action=login | logout | me

declare(strict_types=1);

require_once __DIR__ . '/lib.php';

apply_cors();
start_session();

$action = $_GET['action'] ?? '';

if ($action === 'login') {
    require_method('POST');
    $body = read_json_body();
    $username = trim((string)($body['username'] ?? ''));
    $password = (string)($body['password'] ?? '');
    if ($username === '' || $password === '') {
        fail(422, 'Informe usuário e senha.');
    }

    // Anti força bruta por IP (arquivo em /tmp): até 5 falhas a cada 15 min.
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $rlFile = sys_get_temp_dir() . '/admin_login_rl_' . md5($ip);
    $now = time();
    $fails = array_values(array_filter(
        (array) json_decode((string) @file_get_contents($rlFile), true),
        fn($t) => is_int($t) && $t > $now - 900
    ));
    if (count($fails) >= 5) {
        header('Retry-After: ' . max(1, ($fails[0] + 900) - $now));
        fail(429, 'Muitas tentativas. Tente novamente em alguns minutos.');
    }

    $stmt = db()->prepare('SELECT id, username, password_hash FROM admin_users WHERE username = ? LIMIT 1');
    $stmt->execute([$username]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($password, $user['password_hash'])) {
        $fails[] = $now;
        @file_put_contents($rlFile, json_encode($fails), LOCK_EX);
        fail(401, 'Usuário ou senha inválidos.');
    }

    @unlink($rlFile);
    session_regenerate_id(true);
    $_SESSION['admin_id'] = (int)$user['id'];
    $_SESSION['admin_user'] = $user['username'];

    send_json(200, [
        'user' => ['id' => (int)$user['id'], 'username' => $user['username']],
        'csrf' => csrf_token(),
    ]);
}

if ($action === 'logout') {
    require_method('POST');
    $_SESSION = [];
    session_destroy();
    send_json(200, ['ok' => true]);
}

if ($action === 'me') {
    if (!is_authenticated()) {
        send_json(200, ['user' => null]);
    }
    send_json(200, [
        'user' => ['id' => (int)$_SESSION['admin_id'], 'username' => $_SESSION['admin_user']],
        'csrf' => csrf_token(),
    ]);
}

fail(404, 'Ação desconhecida.');
