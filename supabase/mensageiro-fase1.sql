-- Reino360 Mensagens — Fase 1 (2026-12-14)
-- Mensageiro cristão aberto: perfis com @usuário, conversas 1:1, grupo
-- geral, mensagens em tempo real, denúncias, bloqueios e push.
-- Aplicar no SQL Editor do projeto do Reino360 (hdquodtijtlcesrbnnpu).

-- ============ Tabelas ============
create table if not exists public.perfis_mensageiro (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null,
  usuario text not null unique,
  foto_url text,
  banido boolean not null default false,
  aceitou_termos_em timestamptz,
  criado_em timestamptz not null default now(),
  constraint usuario_formato check (usuario = lower(usuario) and usuario ~ '^[a-z0-9_.]{3,30}$')
);

create table if not exists public.conversas (
  id uuid primary key default gen_random_uuid(),
  tipo text not null check (tipo in ('direta','grupo')),
  titulo text,
  criada_em timestamptz not null default now()
);

create table if not exists public.participantes (
  conversa_id uuid not null references public.conversas(id) on delete cascade,
  perfil_id uuid not null references public.perfis_mensageiro(id) on delete cascade,
  entrou_em timestamptz not null default now(),
  ultima_leitura timestamptz not null default now(),
  primary key (conversa_id, perfil_id)
);

create table if not exists public.mensagens_mensageiro (
  id uuid primary key default gen_random_uuid(),
  conversa_id uuid not null references public.conversas(id) on delete cascade,
  autor_id uuid not null references public.perfis_mensageiro(id) on delete cascade,
  texto text not null check (char_length(texto) between 1 and 2000),
  criada_em timestamptz not null default now(),
  apagada boolean not null default false
);

create table if not exists public.denuncias (
  id uuid primary key default gen_random_uuid(),
  denunciante_id uuid not null references public.perfis_mensageiro(id) on delete cascade,
  denunciado_id uuid references public.perfis_mensageiro(id) on delete set null,
  mensagem_id uuid references public.mensagens_mensageiro(id) on delete set null,
  motivo text,
  criada_em timestamptz not null default now(),
  resolvida boolean not null default false
);

create table if not exists public.bloqueios (
  bloqueador_id uuid not null references public.perfis_mensageiro(id) on delete cascade,
  bloqueado_id uuid not null references public.perfis_mensageiro(id) on delete cascade,
  criado_em timestamptz not null default now(),
  primary key (bloqueador_id, bloqueado_id)
);

create table if not exists public.mensagens_push (
  id uuid primary key default gen_random_uuid(),
  perfil_id uuid not null references public.perfis_mensageiro(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  criado_em timestamptz not null default now()
);

create index if not exists idx_msg_conversa on public.mensagens_mensageiro (conversa_id, criada_em);
create index if not exists idx_part_perfil on public.participantes (perfil_id);
create index if not exists idx_push_perfil on public.mensagens_push (perfil_id);

-- ============ Funções auxiliares (RLS) ============
create or replace function public.eh_participante(p_conversa uuid, p_perfil uuid)
returns boolean language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.participantes where conversa_id = p_conversa and perfil_id = p_perfil);
$$;

create or replace function public.esta_banido(p_perfil uuid)
returns boolean language sql security definer set search_path = public stable as $$
  select coalesce((select banido from public.perfis_mensageiro where id = p_perfil), false);
$$;

-- ============ RLS ============
alter table public.perfis_mensageiro enable row level security;
alter table public.conversas enable row level security;
alter table public.participantes enable row level security;
alter table public.mensagens_mensageiro enable row level security;
alter table public.denuncias enable row level security;
alter table public.bloqueios enable row level security;
alter table public.mensagens_push enable row level security;

-- Perfis: leitura pública para logados (busca de pessoas); escrita só do dono.
drop policy if exists perfis_select on public.perfis_mensageiro;
create policy perfis_select on public.perfis_mensageiro for select to authenticated using (true);
drop policy if exists perfis_insert on public.perfis_mensageiro;
create policy perfis_insert on public.perfis_mensageiro for insert to authenticated with check (id = auth.uid());
drop policy if exists perfis_update on public.perfis_mensageiro;
create policy perfis_update on public.perfis_mensageiro for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- O campo "banido" só muda pela equipe (service role); o dono não se desbane.
create or replace function public.proteger_banido()
returns trigger language plpgsql as $$
begin
  if new.banido is distinct from old.banido and coalesce(auth.role(), '') <> 'service_role' then
    new.banido := old.banido;
  end if;
  return new;
end $$;
drop trigger if exists trg_proteger_banido on public.perfis_mensageiro;
create trigger trg_proteger_banido before update on public.perfis_mensageiro
  for each row execute function public.proteger_banido();

-- Conversas: vê quem participa (o grupo geral é visível para logados).
drop policy if exists conversas_select on public.conversas;
create policy conversas_select on public.conversas for select to authenticated
  using (public.eh_participante(id, auth.uid()) or tipo = 'grupo');
drop policy if exists conversas_insert on public.conversas;
create policy conversas_insert on public.conversas for insert to authenticated with check (true);

-- Participantes: vê os seus e os das suas conversas; entra só como si mesmo.
drop policy if exists participantes_select on public.participantes;
create policy participantes_select on public.participantes for select to authenticated
  using (perfil_id = auth.uid() or public.eh_participante(conversa_id, auth.uid()));
drop policy if exists participantes_insert on public.participantes;
create policy participantes_insert on public.participantes for insert to authenticated
  with check (perfil_id = auth.uid());
drop policy if exists participantes_update on public.participantes;
create policy participantes_update on public.participantes for update to authenticated
  using (perfil_id = auth.uid()) with check (perfil_id = auth.uid());
drop policy if exists participantes_delete on public.participantes;
create policy participantes_delete on public.participantes for delete to authenticated
  using (perfil_id = auth.uid());

-- Mensagens: lê quem participa; envia quem participa, sem estar banido e
-- sem bloqueio entre as partes (nas conversas diretas).
drop policy if exists mensagens_select on public.mensagens_mensageiro;
create policy mensagens_select on public.mensagens_mensageiro for select to authenticated
  using (public.eh_participante(conversa_id, auth.uid()));
drop policy if exists mensagens_insert on public.mensagens_mensageiro;
create policy mensagens_insert on public.mensagens_mensageiro for insert to authenticated
  with check (
    autor_id = auth.uid()
    and public.eh_participante(conversa_id, auth.uid())
    and not public.esta_banido(auth.uid())
    and not exists (
      select 1 from public.conversas c
      where c.id = conversa_id and c.tipo = 'direta'
        and exists (
          select 1 from public.bloqueios b
          join public.participantes p on p.conversa_id = c.id and p.perfil_id <> auth.uid()
          where (b.bloqueador_id = p.perfil_id and b.bloqueado_id = auth.uid())
             or (b.bloqueador_id = auth.uid() and b.bloqueado_id = p.perfil_id)
        )
    )
  );
drop policy if exists mensagens_update on public.mensagens_mensageiro;
create policy mensagens_update on public.mensagens_mensageiro for update to authenticated
  using (autor_id = auth.uid()) with check (autor_id = auth.uid());

-- Denúncias e bloqueios: cada um cuida dos seus.
drop policy if exists denuncias_insert on public.denuncias;
create policy denuncias_insert on public.denuncias for insert to authenticated
  with check (denunciante_id = auth.uid());
drop policy if exists denuncias_select on public.denuncias;
create policy denuncias_select on public.denuncias for select to authenticated
  using (denunciante_id = auth.uid());
drop policy if exists bloqueios_all on public.bloqueios;
create policy bloqueios_all on public.bloqueios for all to authenticated
  using (bloqueador_id = auth.uid()) with check (bloqueador_id = auth.uid());

-- Push do mensageiro: cada um registra e lê só os próprios aparelhos.
drop policy if exists msgpush_all on public.mensagens_push;
create policy msgpush_all on public.mensagens_push for all to authenticated
  using (perfil_id = auth.uid()) with check (perfil_id = auth.uid());

-- ============ Conversa direta (cria ou reaproveita) ============
create or replace function public.criar_conversa_direta(p_outro uuid)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_eu uuid := auth.uid();
  v_id uuid;
begin
  if v_eu is null then raise exception 'não autenticado'; end if;
  if p_outro = v_eu then raise exception 'conversa consigo mesmo'; end if;
  select c.id into v_id
    from public.conversas c
   where c.tipo = 'direta'
     and exists (select 1 from public.participantes p where p.conversa_id = c.id and p.perfil_id = v_eu)
     and exists (select 1 from public.participantes p where p.conversa_id = c.id and p.perfil_id = p_outro)
   limit 1;
  if v_id is not null then return v_id; end if;
  insert into public.conversas (tipo) values ('direta') returning id into v_id;
  insert into public.participantes (conversa_id, perfil_id) values (v_id, v_eu), (v_id, p_outro);
  return v_id;
end $$;

-- ============ Grupo geral "Reino360" ============
insert into public.conversas (id, tipo, titulo)
values ('00000000-0000-0000-0000-000000000360', 'grupo', 'Reino360')
on conflict (id) do nothing;

-- Todo perfil novo entra automaticamente no grupo geral.
create or replace function public.entrar_grupo_geral()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.participantes (conversa_id, perfil_id)
  values ('00000000-0000-0000-0000-000000000360', new.id)
  on conflict do nothing;
  return new;
end $$;
drop trigger if exists trg_grupo_geral on public.perfis_mensageiro;
create trigger trg_grupo_geral after insert on public.perfis_mensageiro
  for each row execute function public.entrar_grupo_geral();

-- ============ Tempo real ============
do $$
begin
  alter publication supabase_realtime add table public.mensagens_mensageiro;
exception
  when duplicate_object then null;
end $$;
