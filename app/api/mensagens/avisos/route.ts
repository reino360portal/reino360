import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import * as webPush from 'web-push';
import { getSupabaseServer, isServiceRoleConfigured } from '../../../../lib/supabase-server';

export const dynamic = 'force-dynamic';

// Avisa por notificação (push) os outros participantes de uma conversa
// quando chega mensagem nova no Reino360 Mensagens.
// Chamado pelo navegador de quem enviou, com o token de login dele.
// A leitura das inscrições dos outros é feita no servidor (service role).

interface PushRow {
  id: string;
  endpoint: string;
  p256dh: string;
  auth: string;
}

export async function POST(request: Request) {
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT;
  if (!publicKey || !privateKey || !subject || !isServiceRoleConfigured()) {
    return NextResponse.json({ error: 'Push não configurado.' }, { status: 503 });
  }

  const authHeader = request.headers.get('authorization') || '';
  const token = authHeader.replace(/^Bearer\s+/i, '');
  if (!token) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  let conversaId = '';
  let texto = '';
  try {
    const body = await request.json();
    conversaId = String(body.conversa_id || '');
    texto = String(body.texto || '').slice(0, 120);
  } catch {
    return NextResponse.json({ error: 'Pedido inválido.' }, { status: 400 });
  }
  if (!conversaId) {
    return NextResponse.json({ error: 'Pedido inválido.' }, { status: 400 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const clienteUsuario = createClient(url, anonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: userData, error: userError } = await clienteUsuario.auth.getUser(token);
  if (userError || !userData.user) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }
  const meuId = userData.user.id;

  const server = getSupabaseServer();

  // Quem envia precisa participar da conversa.
  const { data: souParte } = await server
    .from('participantes')
    .select('perfil_id')
    .eq('conversa_id', conversaId)
    .eq('perfil_id', meuId)
    .maybeSingle();
  if (!souParte) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 403 });
  }

  const { data: remetente } = await server
    .from('perfis_mensageiro')
    .select('nome')
    .eq('id', meuId)
    .maybeSingle();

  const { data: partes } = await server
    .from('participantes')
    .select('perfil_id')
    .eq('conversa_id', conversaId)
    .neq('perfil_id', meuId);
  const outros = (partes || []).map((p) => p.perfil_id);
  if (outros.length === 0) {
    return NextResponse.json({ enviados: 0 });
  }

  const { data: subs } = await server
    .from('mensagens_push')
    .select('id, endpoint, p256dh, auth')
    .in('perfil_id', outros);
  if (!subs || subs.length === 0) {
    return NextResponse.json({ enviados: 0 });
  }

  webPush.setVapidDetails(subject, publicKey, privateKey);
  const payload = JSON.stringify({
    title: `💬 ${remetente?.nome || 'Reino360 Mensagens'}`,
    body: texto || 'Você recebeu uma nova mensagem.',
    icon: '/icon-mensagens-192.png',
    url: `/mensagens/conversa/${conversaId}`,
  });

  let enviados = 0;
  for (const row of subs as PushRow[]) {
    try {
      await webPush.sendNotification(
        { endpoint: row.endpoint, keys: { p256dh: row.p256dh, auth: row.auth } },
        payload,
      );
      enviados++;
    } catch (err) {
      const status = (err as { statusCode?: number }).statusCode;
      if (status === 404 || status === 410) {
        await server.from('mensagens_push').delete().eq('id', row.id);
      }
    }
  }
  return NextResponse.json({ enviados });
}
