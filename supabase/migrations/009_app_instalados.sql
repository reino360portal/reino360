-- Migration 009 — Contador de aplicativos instalados (2026-12-07)
-- Pedido do Waldir: saber quantos aplicativos (PWA) do Reino360 foram
-- instalados. Reaproveita a tabela site_stats da migration 008, com uma
-- chave nova, e uma funcao que soma +1 a cada instalacao detectada.
-- A deteccao acontece no navegador (componente RegistrarInstalacao):
-- evento "appinstalled" no Android/Chrome e primeira abertura em modo
-- aplicativo no iPhone. Instalacoes anteriores a esta migration nao
-- tem como ser contadas — a contagem comeca do zero a partir daqui.

insert into public.site_stats (chave, valor) values ('apps_instalados', 0)
  on conflict (chave) do nothing;

-- Soma +1 instalacao e devolve o novo total. Roda como dona da funcao
-- (security definer), por isso consegue gravar mesmo sem politica
-- de escrita na tabela.
create or replace function public.registrar_instalacao()
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  total bigint;
begin
  update public.site_stats set valor = valor + 1
    where chave = 'apps_instalados'
    returning valor into total;
  return total;
end;
$$;
grant execute on function public.registrar_instalacao() to anon;
