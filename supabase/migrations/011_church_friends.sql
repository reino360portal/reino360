-- 011: Amigos da Igreja — lista de contatos SEPARADA do rol de membros:
-- pessoas que estão sendo evangelizadas, para a igreja manter contato
-- e enviar mensagens. Vale para todas as igrejas.
create table if not exists church_friends (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches (id) on delete cascade,
  name text not null,
  phone text,
  invited_by text,
  notes text,
  created_at timestamptz not null default now()
);
create index if not exists church_friends_church_idx on church_friends (church_id);
alter table church_friends enable row level security;
drop policy if exists "owner read church_friends" on church_friends;
create policy "owner read church_friends" on church_friends for select using (is_my_church(church_id));
drop policy if exists "owner write church_friends" on church_friends;
create policy "owner write church_friends" on church_friends for all using (is_my_church(church_id)) with check (is_my_church(church_id));
grant select, insert, update, delete on church_friends to authenticated;
