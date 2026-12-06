-- Reparo parte 3 (2026-12-06): permissao de INSERT para o visitante
-- (papel "anon") nas tabelas dos formularios publicos.
-- As politicas RLS ja existiam ("anyone insert community message",
-- "anyone insert prayer", leads), mas faltava o GRANT da tabela —
-- por isso o chat da comunidade (e os formularios de oracao e de
-- contato) devolviam "permission denied for table ..." (erro 42501)
-- e nada era enviado. A migration 007 (devocionais) ja trazia o
-- grant dela, por isso os devocionais sempre funcionaram.
grant insert on public.messages to anon;
grant insert on public.prayer_requests to anon;
grant insert on public.leads to anon;
