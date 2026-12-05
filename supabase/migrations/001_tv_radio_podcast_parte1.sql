-- Reino360 — TV online, Rádio online e Podcast
-- Como aplicar: no painel do Supabase, abra SQL Editor, cole este arquivo
-- e execute. NÃO é aplicado automaticamente pelo site.
-- Depende do schema principal (supabase/schema.sql), que já cria a função
-- is_my_church(uuid) usada nas políticas abaixo.

-- ================= Canais ao vivo (TV e Rádio) =================
-- Uma linha por igreja e por tipo. church_id NULL = canal do portal
-- (Reino360). A igreja configura o próprio link no painel, aba
-- "TV, Rádio e Podcast".
create table if not exists media_channels (
  id uuid primary key default gen_random_uuid(),
  church_id uuid references churches (id) on delete cascade,
  kind text not null check (kind in ('tv', 'radio')),
  title text,
  live_url text,
  is_live boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- Um canal de cada tipo por igreja; um canal de cada tipo para o portal.
create unique index if not exists media_channels_church_kind_idx
  on media_channels (church_id, kind) where church_id is not null;
create unique index if not exists media_channels_portal_kind_idx
  on media_channels (kind) where church_id is null;

-- Playlist de louvor do Spotify da rádio (link ou ID). Se vazio, a página
-- da rádio usa a playlist de exemplo do portal.
alter table media_channels
  add column if not exists spotify_playlist_url text;

-- Vídeo de louvor do YouTube da rádio (link ou ID). Se vazio, a página
-- da rádio usa o vídeo de exemplo do portal (louvores inteiros).
alter table media_channels
  add column if not exists youtube_music_url text;

-- ================= Vídeos e áudios gravados =================
create table if not exists media_items (
  id uuid primary key default gen_random_uuid(),
  church_id uuid references churches (id) on delete cascade,
  kind text not null check (kind in ('video', 'audio')),
  title text not null,
  description text,
  media_url text not null,
  thumbnail_url text,
  duration_text text,
  published_at timestamptz,
  is_example boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists media_items_church_idx on media_items (church_id, kind);

-- ================= Episódios de podcast =================
create table if not exists podcast_episodes (
  id uuid primary key default gen_random_uuid(),
  church_id uuid references churches (id) on delete cascade,
  title text not null,
  description text,
  media_url text not null,
  media_kind text not null check (media_kind in ('audio', 'video')),
  duration_seconds integer,
  published_at timestamptz,
  is_example boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists podcast_episodes_church_idx on podcast_episodes (church_id);

-- ================= RLS =================
alter table media_channels enable row level security;
alter table media_items enable row level security;
alter table podcast_episodes enable row level security;

-- Leitura pública: qualquer visitante assiste TV, ouve a rádio e o podcast.
drop policy if exists "public read media_channels" on media_channels;
create policy "public read media_channels" on media_channels
  for select using (true);
drop policy if exists "public read media_items" on media_items;
create policy "public read media_items" on media_items
  for select using (true);
drop policy if exists "public read podcast_episodes" on podcast_episodes;
create policy "public read podcast_episodes" on podcast_episodes
  for select using (true);

-- Só o dono da igreja gerencia os canais, mídias e episódios dela.
drop policy if exists "owner manage media_channels" on media_channels;
create policy "owner manage media_channels" on media_channels
  for all using (church_id is not null and is_my_church(church_id))
  with check (church_id is not null and is_my_church(church_id));
drop policy if exists "owner manage media_items" on media_items;
create policy "owner manage media_items" on media_items
  for all using (church_id is not null and is_my_church(church_id))
  with check (church_id is not null and is_my_church(church_id));
drop policy if exists "owner manage podcast_episodes" on podcast_episodes;
create policy "owner manage podcast_episodes" on podcast_episodes
  for all using (church_id is not null and is_my_church(church_id))
  with check (church_id is not null and is_my_church(church_id));
