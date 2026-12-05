-- Reino360 — Devocional do Dia (vídeo diário na página inicial)
-- Como aplicar: no painel do Supabase, abra SQL Editor, cole este arquivo
-- e execute. NÃO é aplicado automaticamente pelo site.
--
-- A rotina diária publica o devocional usando só a chave pública (anon):
-- sobe o vídeo no bucket "devocionais" e insere a linha nesta tabela.
-- A página inicial lê a linha mais recente (data <= hoje) e mostra o
-- vídeo no lugar do Versículo do Dia; sem nenhuma linha, o versículo
-- continua aparecendo (fallback no componente DevocionalDoDia).

create table if not exists devocional_videos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  versiculo text,
  video_url text not null,
  capa_url text,
  data date not null unique,
  created_at timestamptz not null default now()
);

-- ================= RLS =================
alter table devocional_videos enable row level security;

-- Qualquer visitante pode ler os devocionais publicados.
drop policy if exists "public read devocional_videos" on devocional_videos;
create policy "public read devocional_videos" on devocional_videos
  for select using (true);

-- A rotina diária publica com a chave pública (anon).
drop policy if exists "anon insert devocional_videos" on devocional_videos;
create policy "anon insert devocional_videos" on devocional_videos
  for insert to anon with check (true);

grant select, insert on devocional_videos to anon;
grant select on devocional_videos to authenticated;

-- ================= Storage: bucket "devocionais" =================
insert into storage.buckets (id, name, public)
values ('devocionais', 'devocionais', true)
on conflict (id) do nothing;

-- Qualquer visitante pode ver e baixar os vídeos do bucket.
drop policy if exists "public read devocionais" on storage.objects;
create policy "public read devocionais" on storage.objects
  for select using (bucket_id = 'devocionais');

-- A rotina diária sobe e atualiza os arquivos com a chave pública.
drop policy if exists "anon insert devocionais" on storage.objects;
create policy "anon insert devocionais" on storage.objects
  for insert to anon with check (bucket_id = 'devocionais');

drop policy if exists "anon update devocionais" on storage.objects;
create policy "anon update devocionais" on storage.objects
  for update to anon using (bucket_id = 'devocionais')
  with check (bucket_id = 'devocionais');
