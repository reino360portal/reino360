-- Reino360 — schema do Supabase (Postgres)
-- Como usar: no painel do Supabase, abra SQL Editor, cole este arquivo e execute.
-- As tabelas usam RLS (Row Level Security): cada igreja só vê os próprios dados.
-- Visitante é grátis e não precisa de login para ver o diretório, a página
-- pública da igreja e o chat da comunidade. A igreja paga (Pro/Master) para
-- criar a página e usar o painel; o dono da igreja é o usuário autenticado
-- (owner_id = auth.uid()).

create extension if not exists "pgcrypto";

-- Planos pagos da igreja (não há plano grátis para igrejas)
do $$ begin
  create type church_plan as enum ('pro', 'master');
exception when duplicate_object then null; end $$;

do $$ begin
  create type plan_status as enum ('ativa', 'pendente', 'cancelada');
exception when duplicate_object then null; end $$;

-- Igrejas (página pública dentro do portal)
create table if not exists churches (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  slug text not null unique,
  city text,
  state text,
  address text,
  description text,
  plan church_plan not null default 'pro',
  plan_status plan_status not null default 'pendente',
  access_code_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists churches_slug_idx on churches (slug);
create index if not exists churches_owner_idx on churches (owner_id);

-- Membros da igreja
create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches (id) on delete cascade,
  name text not null,
  email text,
  phone text,
  role text default 'membro',
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists members_church_idx on members (church_id);

-- Visitantes e discipulado (fluxo Reino Acolhe)
create table if not exists visitors (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches (id) on delete cascade,
  name text not null,
  phone text,
  first_visit date,
  stage text not null default 'visitante',
  notes text,
  created_at timestamptz not null default now()
);
create index if not exists visitors_church_idx on visitors (church_id);

-- Pedidos de oração (públicos ou privados)
create table if not exists prayer_requests (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches (id) on delete cascade,
  author_name text,
  title text not null,
  content text not null,
  is_public boolean not null default false,
  answered boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists prayer_church_idx on prayer_requests (church_id);

-- Mural de avisos
create table if not exists announcements (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches (id) on delete cascade,
  title text not null,
  content text not null,
  created_at timestamptz not null default now()
);
create index if not exists announcements_church_idx on announcements (church_id);

-- Agenda / eventos (os eventos aparecem na página pública da igreja)
create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches (id) on delete cascade,
  title text not null,
  description text,
  starts_at timestamptz not null,
  location text,
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists events_church_idx on events (church_id);

-- Biblioteca de sermões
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

-- ================= RLS =================
alter table churches enable row level security;
alter table members enable row level security;
alter table visitors enable row level security;
alter table prayer_requests enable row level security;
alter table announcements enable row level security;
alter table events enable row level security;
alter table sermons enable row level security;
alter table finance_entries enable row level security;
alter table messages enable row level security;
alter table bible_studies enable row level security;
alter table leads enable row level security;

-- Leitura pública: diretório e página pública da igreja
drop policy if exists "public read churches" on churches;
create policy "public read churches" on churches
  for select using (true);

-- Dono da igreja gerencia a própria igreja
drop policy if exists "owner manage own church" on churches;
create policy "owner manage own church" on churches
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

-- Função auxiliar: a igreja pertence ao usuário logado?
create or replace function is_my_church(p_church_id uuid)
returns boolean language sql stable as $$
  select exists (
    select 1 from churches c where c.id = p_church_id and c.owner_id = auth.uid()
  );
$$;

-- Dados internos: só o dono da igreja (select/insert/update/delete)
-- Oração pública, evento público e sermão podem ser lidos por qualquer pessoa.
drop policy if exists "owner read members" on members;
create policy "owner read members" on members
  for select using (is_my_church(church_id));
drop policy if exists "owner write members" on members;
create policy "owner write members" on members
  for all using (is_my_church(church_id)) with check (is_my_church(church_id));

drop policy if exists "owner manage visitors" on visitors;
create policy "owner manage visitors" on visitors
  for all using (is_my_church(church_id)) with check (is_my_church(church_id));

drop policy if exists "public read public prayers" on prayer_requests;
create policy "public read public prayers" on prayer_requests
  for select using (is_public = true);
drop policy if exists "owner manage prayers" on prayer_requests;
create policy "owner manage prayers" on prayer_requests
  for all using (is_my_church(church_id)) with check (is_my_church(church_id));
drop policy if exists "anyone insert prayer" on prayer_requests;
create policy "anyone insert prayer" on prayer_requests
  for insert with check (true);

drop policy if exists "public read announcements" on announcements;
create policy "public read announcements" on announcements
  for select using (true);
drop policy if exists "owner manage announcements" on announcements;
create policy "owner manage announcements" on announcements
  for all using (is_my_church(church_id)) with check (is_my_church(church_id));

drop policy if exists "public read public events" on events;
create policy "public read public events" on events
  for select using (is_public = true);
drop policy if exists "owner manage events" on events;
create policy "owner manage events" on events
  for all using (is_my_church(church_id)) with check (is_my_church(church_id));

drop policy if exists "public read sermons" on sermons;
create policy "public read sermons" on sermons
  for select using (true);
drop policy if exists "owner manage sermons" on sermons;
create policy "owner manage sermons" on sermons
  for all using (is_my_church(church_id)) with check (is_my_church(church_id));

drop policy if exists "owner manage finance" on finance_entries;
create policy "owner manage finance" on finance_entries
  for all using (is_my_church(church_id)) with check (is_my_church(church_id));

drop policy if exists "public read community messages" on messages;
create policy "public read community messages" on messages
  for select using (scope = 'comunidade');
drop policy if exists "owner read internal messages" on messages;
create policy "owner read internal messages" on messages
  for select using (scope = 'interno' and church_id is not null and is_my_church(church_id));
drop policy if exists "anyone insert community message" on messages;
create policy "anyone insert community message" on messages
  for insert with check (scope = 'comunidade');
drop policy if exists "owner insert internal message" on messages;
create policy "owner insert internal message" on messages
  for insert with check (scope = 'interno' and church_id is not null and is_my_church(church_id));

drop policy if exists "public read free studies" on bible_studies;
create policy "public read free studies" on bible_studies
  for select using (is_paid = false);
drop policy if exists "owner manage studies" on bible_studies;
create policy "owner manage studies" on bible_studies
  for all using (church_id is null or is_my_church(church_id))
  with check (church_id is null or is_my_church(church_id));

-- Leads: só inserção pública (o dono lê pelo painel do Supabase)
drop policy if exists "anyone insert lead" on leads;
create policy "anyone insert lead" on leads
  for insert with check (true);

-- ============================================================
-- REPARO — permissões que faltavam + tabela de notícias
-- ============================================================
-- O banco foi criado sem a função is_my_church e sem as
-- permissões de leitura, por isso o site mostrava tudo vazio
-- e a migration 006 dava erro. Este trecho corrige isso.

-- Permissão para o site ler o banco (papel anon) e para as
-- igrejas logadas gerenciarem os próprios dados (authenticated).
-- As políticas de segurança (RLS) continuam valendo: cada
-- igreja só vê e edita os próprios dados.
grant select on all tables in schema public to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant execute on function is_my_church(uuid) to anon, authenticated;

-- Para as próximas tabelas (migrations 001, 002, 005) já
-- nascerem com a permissão certa, sem precisar deste reparo.
alter default privileges in schema public grant select on tables to anon;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;
alter default privileges in schema public grant usage, select on sequences to anon, authenticated;

-- Reino360 — Notícias das igrejas
-- Como aplicar: no painel do Supabase, abra SQL Editor, cole este arquivo
-- e execute. NÃO é aplicado automaticamente pelo site.
-- Depende do schema principal (supabase/schema.sql), que já cria a função
-- is_my_church(uuid) usada nas políticas abaixo.
--
-- Modelo igual ao do mural de avisos: a igreja publica a notícia no
-- painel (aba Notícias) e qualquer visitante lê no portal (/noticias).
-- A página começa vazia — nenhuma notícia é inventada aqui.

create table if not exists news (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches (id) on delete cascade,
  title text not null,
  summary text,
  content text,
  source_url text,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create index if not exists news_church_idx on news (church_id);
create index if not exists news_published_idx on news (published_at desc);

-- ================= RLS =================
alter table news enable row level security;

-- Qualquer visitante pode ler as notícias publicadas.
drop policy if exists "public read news" on news;
create policy "public read news" on news
  for select using (true);

-- Só o dono da igreja publica, edita e exclui as notícias dela.
drop policy if exists "owner manage news" on news;
create policy "owner manage news" on news
  for all using (is_my_church(church_id)) with check (is_my_church(church_id));
