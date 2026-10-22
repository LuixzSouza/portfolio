-- Projetos: conteúdo do case editável pelo painel (resumo, solução, objetivos, desafios, aprendizados).
-- Rodar UMA vez no banco de produção (phpMyAdmin → SQL). Se der "Duplicate column", já foi aplicada.
-- Enquanto não rodar, a API segue funcionando sem esses campos (projects.php detecta a coluna).
ALTER TABLE projects ADD COLUMN extras JSON NULL AFTER data_en;
