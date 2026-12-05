-- Reino360 — permissões de leitura do site (parte 2 do reparo)
-- Rode depois da parte 1. Sem estes GRANTs o site não consegue
-- ler o banco (erro "permission denied").

-- O site lê o banco como anon; as igrejas logadas gerenciam
-- os próprios dados como authenticated. As políticas de
-- segurança (RLS, parte 1) continuam valendo.
grant select on all tables in schema public to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant execute on function is_my_church(uuid) to anon, authenticated;

-- Para as próximas tabelas (migrations 001, 002, 005) já
-- nascerem com a permissão certa.
alter default privileges in schema public grant select on tables to anon;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;
alter default privileges in schema public grant usage, select on sequences to anon, authenticated;
