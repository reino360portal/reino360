import { NextResponse } from 'next/server';
import * as webPush from 'web-push';
import { getVersiculoDoDia } from '../../../../lib/versiculo-do-dia';
import { getSupabase, isSupabaseConfigured } from '../../../../lib/supabase';

export const dynamic = 'force-dynamic';

// Rota chamada todo dia pelo cron da Vercel (vercel.json): envia o
// Versículo do Dia para todos os navegadores inscritos.
// Proteção: a Vercel envia automaticamente o cabeçalho
// "Authorization: Bearer <CRON_SECRET>" quando a variável CRON_SECRET
// está configurada no projeto. Sem ela, a rota não dispara.

interface PushRow {
  endpoint: string;
  p256dh: string;
  auth: string;
}

// Data de hoje no horário de Campo Grande (o portal é do Mato Grosso do
// Sul), para o versículo enviado ser o mesmo que aparece no site.
function hojeCampoGrande(): Date {
  const partes = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Campo_Grande',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(new Date());
  const valor = (tipo: string) =>
    Number(partes.find((p) => p.type === tipo)?.value);
  return new Date(valor('year'), valor('month') - 1, valor('day'), 12);
}

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return NextResponse.json(
      { error: 'CRON_SECRET não configurado na Vercel.' },
      { status: 503 },
    );
  }
  const auth = request.headers.get('authorization');
  if (auth !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT;
  if (!publicKey || !privateKey || !subject) {
    return NextResponse.json(
      { error: 'Chaves VAPID não configuradas na Vercel.' },
      { status: 503 },
    );
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Banco não configurado.' },
      { status: 503 },
    );
  }

  const versiculo = getVersiculoDoDia(hojeCampoGrande());
  const payload = JSON.stringify({
    title: 'Versículo do Dia — Reino360',
    body: `${versiculo.palavra}: ${versiculo.texto} (${versiculo.referencia})`,
    url: '/',
  });

  const { data, error } = await getSupabase().rpc('get_push_subscriptions');
  if (error || !data) {
    return NextResponse.json(
      { error: 'Não foi possível listar as inscrições.' },
      { status: 500 },
    );
  }

  webPush.setVapidDetails(subject, publicKey, privateKey);

  let enviados = 0;
  let removidos = 0;
  let falhas = 0;

  for (const row of data as PushRow[]) {
    try {
      await webPush.sendNotification(
        {
          endpoint: row.endpoint,
          keys: { p256dh: row.p256dh, auth: row.auth },
        },
        payload,
      );
      enviados += 1;
    } catch (err) {
      const status = (err as { statusCode?: number }).statusCode;
      if (status === 404 || status === 410) {
        // Inscrição expirada ou apagada no navegador: remove do banco.
        await getSupabase().rpc('delete_push_subscription', {
          p_endpoint: row.endpoint,
        });
        removidos += 1;
      } else {
        falhas += 1;
      }
    }
  }

  return NextResponse.json({ enviados, removidos, falhas });
}
