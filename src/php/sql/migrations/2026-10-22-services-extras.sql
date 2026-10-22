-- Serviços: blocos editoriais editáveis pelo painel (destaques, stack, projetos, FAQ).
-- Rodar UMA vez no banco de produção (phpMyAdmin → SQL). Se der "Duplicate column", já foi aplicada.
-- Enquanto não rodar, a API segue funcionando sem esses campos (services.php detecta a coluna).
ALTER TABLE services ADD COLUMN extras JSON NULL AFTER tags;
