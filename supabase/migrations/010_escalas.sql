-- 010: Escala da igreja (quem serve, em qual função, em qual culto/data)
-- + Agenda mensal/anual no painel (eventos + escalas). Vale para todas as igrejas.
create table if not exists escalas (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches (id) on delete cascade,
  member_id uuid references members (id) on delete set null,
  member_name text not null,
  funcao text not null,
  data date not null,
  horario text,
  culto text,
  created_at timestamptz not null default now()
);
create index if not exists escalas_church_idx on escalas (church_id);
alter table escalas enable row level security;
drop policy if exists "owner read escalas" on escalas;
create policy "owner read escalas" on escalas for select using (is_my_church(church_id));
drop policy if exists "owner write escalas" on escalas;
create policy "owner write escalas" on escalas for all using (is_my_church(church_id)) with check (is_my_church(church_id));
grant select, insert, update, delete on escalas to authenticated;
