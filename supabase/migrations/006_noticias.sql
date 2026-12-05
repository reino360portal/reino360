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
