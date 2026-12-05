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
