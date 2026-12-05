-- Reino360 — tabelas que faltavam (parte 0 do reparo)
-- Rode antes da parte 1. Cria só as 5 tabelas que não
-- foram criadas em 04/12 (sermões, finanças, mensagens,
-- estudos bíblicos e leads). Não apaga nada.

create table if not exists sermons (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches (id) on delete cascade,
  title text not null,
  preacher text,
  bible_reference text,
  content text,
  video_url text,
  preached_at date,
  created_at timestamptz not null default now()
);
create index if not exists sermons_church_idx on sermons (church_id);

-- Finanças: dízimos e ofertas (entradas e saídas)
create table if not exists finance_entries (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches (id) on delete cascade,
  kind text not null check (kind in ('dizimo', 'oferta', 'despesa')),
  amount numeric(12, 2) not null check (amount > 0),
  description text,
  entry_date date not null default current_date,
  created_at timestamptz not null default now()
);
create index if not exists finance_church_idx on finance_entries (church_id);

-- Mensagens: chat da comunidade (grátis, sem login) e chat interno da igreja
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  church_id uuid references churches (id) on delete cascade,
  scope text not null check (scope in ('comunidade', 'interno')),
  author_name text not null,
  author_id uuid references auth.users (id) on delete set null,
  content text not null,
  created_at timestamptz not null default now()
);
create index if not exists messages_scope_idx on messages (scope, created_at);

-- Estudos bíblicos
-- PENDENTE (não implementar cobrança agora): alguns estudos serão pagos e
-- produtos terão custo para o visitante. A coluna is_paid existe só para
-- marcar o conteúdo; o bloqueio/pagamento será feito em etapa futura.
create table if not exists bible_studies (
  id uuid primary key default gen_random_uuid(),
  church_id uuid references churches (id) on delete cascade,
  title text not null,
  description text,
  content text,
  is_paid boolean not null default false,
  created_at timestamptz not null default now()
);

-- Leads do formulário de interesse (página inicial)
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  church_name text,
  plan_interest text,
  created_at timestamptz not null default now()
);
