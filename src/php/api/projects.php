<?php
// CRUD de projetos.
//   GET  ?action=list            (público) — só publicados
//   GET  ?action=get&slug=...    (público)
//   GET  ?action=all             (admin)   — todos, inclusive não publicados
//   POST ?action=create          (admin + CSRF)
//   POST ?action=update          (admin + CSRF)
//   POST ?action=delete          (admin + CSRF)

declare(strict_types=1);

require_once __DIR__ . '/lib.php';

apply_cors();
start_session();

/** Linha do banco -> formato da API (tipos corretos: int/bool/array). */
/** A coluna `extras` existe? (banco antigo sem a migração continua funcionando.) */
function projects_has_extras(): bool
{
    static $has = null;
    if ($has === null) {
        $has = (bool)db()->query("SHOW COLUMNS FROM projects LIKE 'extras'")->fetch();
    }
    return $has;
}

/** Lista bilíngue {pt:[...], en:[...]} a partir de texto/array; linhas vazias descartadas. */
function bilingual_list($v): array
{
    $clean = function ($x): array {
        $lines = is_array($x) ? $x : preg_split('/\r?\n/', (string)$x);
        return array_values(array_filter(array_map(fn($l) => trim((string)$l), $lines), fn($l) => $l !== ''));
    };
    $v = is_array($v) ? $v : [];
    return ['pt' => $clean($v['pt'] ?? []), 'en' => $clean($v['en'] ?? [])];
}

/** Conteúdo do case (coluna `extras`). */
function normalize_project_extras(array $b): string
{
    $resumo = is_array($b['resumo'] ?? null) ? $b['resumo'] : [];
    $out = [
        'resumo' => ['pt' => trim((string)($resumo['pt'] ?? '')), 'en' => trim((string)($resumo['en'] ?? ''))],
    ];
    foreach (['conteudo', 'objetivos', 'desafios', 'aprendizados'] as $k) {
        $out[$k] = bilingual_list($b[$k] ?? []);
    }
    return json_encode($out, JSON_UNESCAPED_UNICODE);
}

function project_row_to_api(array $r): array
{
    $extras = array_key_exists('extras', $r) && $r['extras'] !== null ? (json_decode($r['extras'], true) ?: []) : [];
    return [
        'id' => (int)$r['id'],
        'slug' => $r['slug'],
        'nome' => $r['nome'],
        'imagem' => $r['imagem'],
        'tecnologias' => $r['tecnologias'] !== null ? (json_decode($r['tecnologias'], true) ?: []) : [],
        'link_linkedin' => $r['link_linkedin'],
        'link_github' => $r['link_github'],
        'link_ver_projeto' => $r['link_ver_projeto'],
        'descricao_pt' => $r['descricao_pt'],
        'descricao_en' => $r['descricao_en'],
        'data_pt' => $r['data_pt'],
        'data_en' => $r['data_en'],
        'extras' => (object)$extras,
        'ordem' => (int)$r['ordem'],
        'publicado' => (bool)(int)$r['publicado'],
    ];
}

/** Normaliza o payload de criação/edição vindo do painel. */
function read_project_payload(): array
{
    $b = read_json_body();

    $nome = trim((string)($b['nome'] ?? ''));
    if ($nome === '') {
        fail(422, 'Nome é obrigatório.');
    }

    $links = is_array($b['links'] ?? null) ? $b['links'] : [];
    $desc = is_array($b['descricao'] ?? null) ? $b['descricao'] : [];
    $data = is_array($b['data'] ?? null) ? $b['data'] : [];

    return [
        'nome' => $nome,
        'imagem' => str_or_null($b['imagem'] ?? ''),
        'tecnologias' => json_strings($b['tecnologias'] ?? []),
        'link_linkedin' => str_or_null($links['linkedin'] ?? ''),
        'link_github' => str_or_null($links['github'] ?? ''),
        'link_ver_projeto' => str_or_null($links['verProjeto'] ?? ''),
        'descricao_pt' => str_or_null($desc['pt'] ?? ''),
        'descricao_en' => str_or_null($desc['en'] ?? ''),
        'data_pt' => str_or_null($data['pt'] ?? ''),
        'data_en' => str_or_null($data['en'] ?? ''),
        'extras' => normalize_project_extras($b),
        'publicado' => !empty($b['publicado']) ? 1 : 0,
    ];
}

function fetch_project_by_id(int $id): array
{
    $stmt = db()->prepare('SELECT * FROM projects WHERE id = ? LIMIT 1');
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    if (!$row) {
        fail(404, 'Projeto não encontrado.');
    }
    return project_row_to_api($row);
}

$action = $_GET['action'] ?? '';

if ($action === 'list') {
    require_method('GET');
    $rows = db()->query('SELECT * FROM projects WHERE publicado = 1 ORDER BY ordem ASC, id DESC')->fetchAll();
    send_json(200, ['projects' => array_map('project_row_to_api', $rows)]);
}

if ($action === 'get') {
    require_method('GET');
    $slug = (string)($_GET['slug'] ?? '');
    $stmt = db()->prepare('SELECT * FROM projects WHERE slug = ? LIMIT 1');
    $stmt->execute([$slug]);
    $row = $stmt->fetch();
    if (!$row) {
        fail(404, 'Projeto não encontrado.');
    }
    send_json(200, ['project' => project_row_to_api($row)]);
}

if ($action === 'all') {
    require_method('GET');
    require_auth();
    $rows = db()->query('SELECT * FROM projects ORDER BY ordem ASC, id DESC')->fetchAll();
    send_json(200, ['projects' => array_map('project_row_to_api', $rows)]);
}

if ($action === 'create') {
    require_method('POST');
    require_auth();
    require_csrf();
    $p = read_project_payload();
    $slug = unique_slug('projects', slugify_php($p['nome']));
    $stmt = db()->prepare(
        'INSERT INTO projects
            (slug, nome, imagem, tecnologias, link_linkedin, link_github, link_ver_projeto,
             descricao_pt, descricao_en, data_pt, data_en, publicado)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?)'
    );
    $stmt->execute([
        $slug, $p['nome'], $p['imagem'], $p['tecnologias'], $p['link_linkedin'], $p['link_github'],
        $p['link_ver_projeto'], $p['descricao_pt'], $p['descricao_en'], $p['data_pt'], $p['data_en'], $p['publicado'],
    ]);
    $newId = (int)db()->lastInsertId();
    if (projects_has_extras()) {
        db()->prepare('UPDATE projects SET extras = ? WHERE id = ?')->execute([$p['extras'], $newId]);
    }
    send_json(201, ['project' => fetch_project_by_id($newId)]);
}

if ($action === 'update') {
    require_method('POST');
    require_auth();
    require_csrf();
    $id = (int)(read_json_body()['id'] ?? 0);
    if ($id <= 0) {
        fail(422, 'ID inválido.');
    }
    $p = read_project_payload();
    $stmt = db()->prepare(
        'UPDATE projects SET
            nome=?, imagem=?, tecnologias=?, link_linkedin=?, link_github=?, link_ver_projeto=?,
            descricao_pt=?, descricao_en=?, data_pt=?, data_en=?, publicado=?
         WHERE id=?'
    );
    $stmt->execute([
        $p['nome'], $p['imagem'], $p['tecnologias'], $p['link_linkedin'], $p['link_github'], $p['link_ver_projeto'],
        $p['descricao_pt'], $p['descricao_en'], $p['data_pt'], $p['data_en'], $p['publicado'], $id,
    ]);
    if (projects_has_extras()) {
        db()->prepare('UPDATE projects SET extras = ? WHERE id = ?')->execute([$p['extras'], $id]);
    }
    send_json(200, ['project' => fetch_project_by_id($id)]);
}

if ($action === 'delete') {
    require_method('POST');
    require_auth();
    require_csrf();
    $id = (int)(read_json_body()['id'] ?? 0);
    if ($id <= 0) {
        fail(422, 'ID inválido.');
    }
    $stmt = db()->prepare('DELETE FROM projects WHERE id = ?');
    $stmt->execute([$id]);
    send_json(200, ['ok' => true]);
}

if ($action === 'reorder') {
    require_method('POST');
    require_auth();
    require_csrf();
    reorder_table('projects', read_reorder_ids());
    send_json(200, ['ok' => true]);
}

fail(404, 'Ação desconhecida.');
