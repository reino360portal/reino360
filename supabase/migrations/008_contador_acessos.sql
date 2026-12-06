-- Migration 008 — Contador de acessos do portal (2026-12-06)
-- Guarda o total de acessos ao Reino360 e a funcao que soma +1.
-- O selo no canto da tela (componente ContadorOnline) chama a funcao
-- 1 vez por sessao do visitante e le o total pela politica publica.
-- O "online agora" NAO usa esta tabela: e presenca em tempo real.

create table if not exists public.site_stats (
  chave text primary key,
  valor bigint not null default 0
);

insert into public.site_stats (chave, valor) values ('acessos', 0)
  on conflict (chave) do nothing;

alter table public.site_stats enable row level security;

-- Qualquer visitante pode LER o total (escrita so pela funcao abaixo).
drop policy if exists "public read site stats" on public.site_stats;
create policy "public read site stats" on public.site_stats
  for select using (true);
grant select on public.site_stats to anon;

-- Soma +1 acesso e devolve o novo total. Roda como dona da funcao
-- (security definer), por isso consegue gravar mesmo sem politica
-- de escrita na tabela.
create or replace function public.registrar_acesso()
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  total bigint;
begin
  update public.site_stats set valor = valor + 1
    where chave = 'acessos'
    returning valor into total;
  return total;
end;
$$;
grant execute on function public.registrar_acesso() to anon;
