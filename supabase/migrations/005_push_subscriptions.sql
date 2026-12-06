-- Reino360 — Inscrições de push do Versículo do Dia
-- Como aplicar: no painel do Supabase, abra SQL Editor, cole este arquivo
-- e execute. NÃO é aplicado automaticamente pelo site.
-- Depende do schema principal (supabase/schema.sql).
--
-- Modelo: qualquer visitante pode inscrever o navegador/aplicativo para
-- receber o Versículo do Dia todo dia de manhã. As inscrições NUNCA são
-- lidas pelo cliente (não há política de select): só o servidor lê, pela
-- função SECURITY DEFINER get_push_subscriptions(), usando a chave anon.
-- A rota de envio usa a chave anon + essas funções porque não existe
-- chave service_role disponível para o site.

create table if not exists push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);
create index if not exists push_subscriptions_created_idx on push_subscriptions (created_at);

-- ================= RLS =================
alter table push_subscriptions enable row level security;

-- Qualquer visitante pode inscrever o navegador/aplicativo dele.
drop policy if exists "anyone insert push_subscriptions" on push_subscriptions;
create policy "anyone insert push_subscriptions" on push_subscriptions
  for insert with check (true);

-- Não há política de select/update/delete pública: as inscrições só são
-- lidas e apagadas pelas funções SECURITY DEFINER abaixo, chamadas pela
-- rota do servidor (que usa só a chave anon).

-- ================= Funções SECURITY DEFINER =================
-- Lista todas as inscrições (só o servidor usa, na rota de envio).
create or replace function get_push_subscriptions()
returns table (endpoint text, p256dh text, auth text)
language sql
security definer
as $$
  select ps.endpoint, ps.p256dh, ps.auth
  from push_subscriptions ps
  order by ps.created_at;
$$;

-- Apaga uma inscrição pelo endpoint (inscrição expirada ou cancelada).
create or replace function delete_push_subscription(p_endpoint text)
returns void
language sql
security definer
as $$
  delete from push_subscriptions where endpoint = p_endpoint;
$$;

-- O endpoint de inscricao grava com a chave publica (anon):
-- precisa do GRANT da tabela alem da politica RLS.
grant insert on public.push_subscriptions to anon;
