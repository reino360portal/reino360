-- Migration 010: tipo de organização (igreja ou associação)
-- As igrejas já cadastradas ficam marcadas como 'igreja' automaticamente.
alter table public.churches
  add column if not exists tipo text not null default 'igreja';

alter table public.churches
  drop constraint if exists churches_tipo_check;

alter table public.churches
  add constraint churches_tipo_check check (tipo in ('igreja', 'associacao'));
