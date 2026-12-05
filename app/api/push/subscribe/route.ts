import { NextResponse } from 'next/server';
import { getSupabase, isSupabaseConfigured } from '../../../../lib/supabase';

export const dynamic = 'force-dynamic';

interface PushKeys {
  p256dh?: string;
  auth?: string;
}

interface PushSubscriptionBody {
  endpoint?: string;
  keys?: PushKeys;
}

function corpoInvalido() {
  return NextResponse.json(
    { error: 'Inscrição inválida: faltam endpoint ou chaves (p256dh/auth).' },
    { status: 400 },
  );
}

// POST /api/push/subscribe — inscreve o navegador/aplicativo do visitante
// para receber o Versículo do Dia. Corpo: { endpoint, keys: { p256dh, auth } }.
export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Banco não configurado.' },
      { status: 503 },
    );
  }

  let body: PushSubscriptionBody;
  try {
    body = (await request.json()) as PushSubscriptionBody;
  } catch {
    return corpoInvalido();
  }

  const endpoint = typeof body.endpoint === 'string' ? body.endpoint.trim() : '';
  const p256dh = body.keys?.p256dh;
  const auth = body.keys?.auth;
  if (!endpoint || !p256dh || !auth) return corpoInvalido();

  const { error } = await getSupabase()
    .from('push_subscriptions')
    .upsert({ endpoint, p256dh, auth }, { onConflict: 'endpoint' });

  if (error) {
    return NextResponse.json(
      { error: 'Não foi possível salvar a inscrição.' },
      { status: 500 },
    );
  }
  return NextResponse.json({ ok: true });
}

// DELETE /api/push/subscribe — cancela a inscrição. Corpo: { endpoint }.
export async function DELETE(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Banco não configurado.' },
      { status: 503 },
    );
  }

  let body: { endpoint?: string };
  try {
    body = (await request.json()) as { endpoint?: string };
  } catch {
    return NextResponse.json({ error: 'Corpo inválido.' }, { status: 400 });
  }

  const endpoint = typeof body.endpoint === 'string' ? body.endpoint.trim() : '';
  if (!endpoint) {
    return NextResponse.json({ error: 'Falta o endpoint.' }, { status: 400 });
  }

  const { error } = await getSupabase().rpc('delete_push_subscription', {
    p_endpoint: endpoint,
  });

  if (error) {
    return NextResponse.json(
      { error: 'Não foi possível cancelar a inscrição.' },
      { status: 500 },
    );
  }
  return NextResponse.json({ ok: true });
}
