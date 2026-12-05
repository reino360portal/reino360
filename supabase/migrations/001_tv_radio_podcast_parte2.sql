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
