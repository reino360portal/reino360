-- Reino360 — Aconselhamento Pastoral
-- Como aplicar: no painel do Supabase, abra SQL Editor, cole este arquivo
-- e execute. NÃO é aplicado automaticamente pelo site.
-- Depende do schema principal (supabase/schema.sql), que já cria a função
-- is_my_church(uuid) usada nas políticas abaixo.
--
-- Modelo igual ao dos pedidos de oração, mas CONFIDENCIAL: qualquer
-- visitante pode enviar um pedido para a igreja que escolher, só o dono
-- daquela igreja vê os pedidos dela — nunca há leitura pública.

create table if not exists counseling_requests (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches (id) on delete cascade,
  nome text,
  contato text,
  assunto text not null,
  mensagem text not null,
  respondido boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists counseling_church_idx on counseling_requests (church_id);

-- ================= RLS =================
alter table counseling_requests enable row level security;

-- Qualquer pessoa pode enviar um pedido de aconselhamento.
drop policy if exists "anyone insert counseling" on counseling_requests;
create policy "anyone insert counseling" on counseling_requests
  for insert with check (true);

-- Só o dono da igreja lê, atualiza e exclui os pedidos da sua igreja.
-- Não há política de leitura pública: o pedido é confidencial.
drop policy if exists "owner manage counseling" on counseling_requests;
create policy "owner manage counseling" on counseling_requests
  for all using (is_my_church(church_id)) with check (is_my_church(church_id));

-- Visitante envia o pedido sem login: precisa do GRANT da tabela
-- alem da politica RLS (licao do reparo parte 3, 2026-12-06).
grant insert on public.counseling_requests to anon;
