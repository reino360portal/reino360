-- Reino360 — função de segurança (parte 1a do reparo)
-- Arquivo bem pequeno: só cria a função que faltava.
-- Rode numa aba nova e me diga o que apareceu.

create or replace function is_my_church(p_church_id uuid)
returns boolean language sql stable as $$
  select exists (
    select 1 from churches c where c.id = p_church_id and c.owner_id = auth.uid()
  );
$$;

