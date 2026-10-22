// Verifica o site publicado (só leituras — não envia formulário nem grava nada).
// Uso: npm run check:prod            (padrão: https://luixzsouza.com.br)
//      npm run check:prod -- https://outro-dominio
const BASE = (process.argv[2] || "https://luixzsouza.com.br").replace(/\/$/, "");

/** [descrição, caminho, verificação(res, corpo) → true | mensagem de erro] */
const checks = [
  ["Home pt", "/pt", (r) => r.status === 200 || `status ${r.status}`],
  ["API serviços (banco + config.php)", "/php/api/services.php?action=list", (r, b) =>
    (r.status === 200 && /"services"\s*:\s*\[/.test(b)) || `status ${r.status}: ${b.slice(0, 80)}`],
  ["API projetos", "/php/api/projects.php?action=list", (r) => r.status === 200 || `status ${r.status}`],
  ["API conteúdo", "/php/api/content.php?action=list", (r) => r.status === 200 || `status ${r.status}`],
  ["Contato: credenciais SMTP (GET → 405, não 500)", "/php/sendEmail.php", (r, b) =>
    r.status === 405 || `status ${r.status}: ${b.slice(0, 80)} (500 "Configuração de e-mail indisponível" = config.php sem SMTP)`],
  ["Migração services.extras aplicada", "/php/api/services.php?action=list", (r, b) =>
    /"highlights"\s*:/.test(b) || "campos extras ausentes → rodar src/php/sql/migrations/*services-extras.sql"],
  ["Bloqueio de include (db.php → 403)", "/php/api/db.php", (r) => r.status === 403 || `status ${r.status} (deveria ser 403)`],
  ["config.php inacessível", "/php/config.php", (r) => r.status === 403 || `status ${r.status}`],
  ["404 real (não soft 404)", "/nao-existe-check-prod", (r) => r.status === 404 || `status ${r.status} (deveria ser 404)`],
  ["URL antiga /about redireciona", "/about", (r) =>
    ([301, 302].includes(r.status) && /\/(pt|en|es|fr|de|it|zh|ja|ru|ar|hi|ko|id)\/about$/.test(r.headers.get("location") || "")) ||
    `status ${r.status} → ${r.headers.get("location") || "(sem redirect)"}`],
  ["Imagem OG padrão", "/og/default.jpg", (r) => r.status === 200 || `status ${r.status} (publicar public/og/)`],
  ["Sitemap", "/sitemap.xml", (r, b) => (r.status === 200 && b.includes("<urlset")) || `status ${r.status}`],
];

let fails = 0;
for (const [name, path, test] of checks) {
  let result;
  try {
    // Sem Accept-Language: simula o Google (redirect esperado: 301 → /pt).
    const res = await fetch(BASE + path, { redirect: "manual", headers: { "user-agent": "check-prod" } });
    const body = await res.text();
    result = test(res, body);
  } catch (e) {
    result = `erro de rede: ${e.message}`;
  }
  const ok = result === true;
  if (!ok) fails++;
  console.log(`${ok ? "✔" : "✘"} ${name}${ok ? "" : ` — ${result}`}`);
}
console.log(fails ? `\n${fails} verificação(ões) falharam em ${BASE}` : `\nTudo certo em ${BASE}`);
process.exit(fails ? 1 : 0);
