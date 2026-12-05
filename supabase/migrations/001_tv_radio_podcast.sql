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

-- ================= Conteúdo de exemplo (portal) =================
-- Canais do portal, sem transmissão no ar: a igreja (ou o portal) liga
-- o ao vivo no painel informando o link.
insert into media_channels (church_id, kind, title, live_url, is_live)
values
  (null, 'tv', 'TV Reino360 — ao vivo', null, false),
  (null, 'radio', 'Rádio Reino360 — ao vivo', null, false)
on conflict do nothing;

-- Playlist de louvor de exemplo da rádio do portal (Spotify).
update media_channels
  set spotify_playlist_url = 'https://open.spotify.com/playlist/061jx8DxM6A8V0qEQFxGT3'
  where church_id is null and kind = 'radio' and spotify_playlist_url is null;

-- Vídeo de louvor de exemplo da rádio do portal (YouTube — músicas inteiras).
update media_channels
  set youtube_music_url = 'https://www.youtube.com/watch?v=FFf1KgRoGbI'
  where church_id is null and kind = 'radio' and youtube_music_url is null;

-- Vídeos e áudios de exemplo (arquivos públicos de demonstração).
-- A igreja troca pelo conteúdo dela no painel.
insert into media_items (church_id, kind, title, description, media_url, duration_text, published_at, is_example)
values
  (null, 'video', 'Vídeo de exemplo — Culto de domingo',
   'Exemplo de vídeo gravado. Troque pelo link do culto da sua igreja no painel (aba "TV, Rádio e Podcast").',
   'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
   '10 min', '2026-12-04 10:00:00+00', true),
  (null, 'video', 'Vídeo de exemplo — Pregação da semana',
   'Exemplo de pregação gravada. Cadastre o link do YouTube ou do arquivo de vídeo da sua igreja no painel.',
   'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
   '11 min', '2026-12-03 10:00:00+00', true),
  (null, 'audio', 'Áudio de exemplo — Devocional da manhã',
   'Exemplo de programa gravado para a rádio. Troque pelo áudio da sua igreja no painel.',
   'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
   '6 min', '2026-12-04 08:00:00+00', true),
  (null, 'audio', 'Áudio de exemplo — Louvores e adoração',
   'Exemplo de programa musical gravado. Cadastre os áudios da sua igreja no painel.',
   'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
   '7 min', '2026-12-03 08:00:00+00', true)
on conflict do nothing;

insert into podcast_episodes (church_id, title, description, media_url, media_kind, duration_seconds, published_at, is_example)
values
  (null, 'Episódio de exemplo — Fé em tempos difíceis',
   'Episódio de exemplo (áudio). Grave o seu no estúdio da página do podcast ou cadastre o link do episódio da sua igreja.',
   'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
   'audio', 372, '2026-12-04 09:00:00+00', true),
  (null, 'Episódio de exemplo — Família no altar (com vídeo)',
   'Episódio de exemplo (vídeo). O podcast pode ser só áudio ou áudio com vídeo.',
   'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
   'video', 596, '2026-12-02 09:00:00+00', true)
on conflict do nothing;
