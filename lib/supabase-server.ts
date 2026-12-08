import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getSupabase } from './supabase';

// Cliente Supabase SOMENTE para o servidor (rotas app/api). Quando a
// variável SUPABASE_SERVICE_ROLE_KEY está configurada na Vercel, usa ela:
// a service role ignora o RLS, o que é necessário para tarefas sem usuário
// logado — por exemplo, o webhook do Asaas ativando o plano de uma igreja
// quando o pagamento é confirmado.
// Sem a service role, cai para o cliente público de lib/supabase.ts
// (nesse caso, o RLS pode bloquear escritas anônimas — ver
// ASAAS_INTEGRACAO.md).
// NUNCA importe este arquivo em componentes do navegador.
let serverClient: SupabaseClient | null = null;

export function isServiceRoleConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY,
  );
}

export function getSupabaseServer(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && serviceKey) {
    if (!serverClient) {
      serverClient = createClient(url, serviceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
    }
    return serverClient;
  }
  return getSupabase();
}
