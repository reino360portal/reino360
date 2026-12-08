import { NextResponse } from 'next/server';
import {
  consultarAssinaturaAsaas,
  ASAAS_VALOR_PLANO,
} from '../../../../lib/asaas';
import { getSupabaseServer } from '../../../../lib/supabase-server';
import type { ChurchPlan } from '../../../../lib/types';

export const dynamic = 'force-dynamic';

// POST /api/asaas/webhook — recebe os eventos de pagamento do Asaas.
// Configurar no painel do Asaas (Integrações → Webhooks) apontando para
// https://www.reino360.com.br/api/asaas/webhook, com o mesmo token
// guardado na variável ASAAS_WEBHOOK_TOKEN da Vercel: o Asaas envia esse
// token no cabeçalho "asaas-access-token" de cada chamada.
//
// Quando o pagamento de uma assinatura é confirmado (PAYMENT_CONFIRMED ou
// PAYMENT_RECEIVED), a igreja é localizada pelo externalReference da
// assinatura (= slug da igreja) e o plano dela é ativado no Supabase.

interface AsaasWebhookPayment {
  id?: string;
  subscription?: string;
  externalReference?: string;
  value?: number;
  status?: string;
}

interface AsaasWebhookBody {
  event?: string;
  payment?: AsaasWebhookPayment;
}

const EVENTOS_DE_PAGAMENTO = new Set(['PAYMENT_RECEIVED', 'PAYMENT_CONFIRMED']);

function planoPeloValor(valor?: number): ChurchPlan | null {
  if (valor == null) return null;
  if (Math.abs(valor - ASAAS_VALOR_PLANO.pro) < 0.01) return 'pro';
  if (Math.abs(valor - ASAAS_VALOR_PLANO.master) < 0.01) return 'master';
  return null;
}

export async function POST(request: Request) {
  const token = process.env.ASAAS_WEBHOOK_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: 'ASAAS_WEBHOOK_TOKEN não configurado na Vercel.' },
      { status: 503 },
    );
  }
  if (request.headers.get('asaas-access-token') !== token) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  let body: AsaasWebhookBody;
  try {
    body = (await request.json()) as AsaasWebhookBody;
  } catch {
    // Corpo ilegível: responde 200 para o Asaas não ficar tentando de novo.
    return NextResponse.json({ received: true });
  }

  const payment = body.payment;
  if (!body.event || !EVENTOS_DE_PAGAMENTO.has(body.event) || !payment) {
    // Evento que não é confirmação de pagamento: só confirma o recebimento.
    return NextResponse.json({ received: true });
  }

  // Acha o slug da igreja e o plano: primeiro na própria cobrança; se
  // faltar, busca na assinatura dona da cobrança.
  let slug = payment.externalReference?.trim() || '';
  let plano = planoPeloValor(payment.value);
  if ((!slug || !plano) && payment.subscription) {
    try {
      const assinatura = await consultarAssinaturaAsaas(payment.subscription);
      if (!slug) slug = assinatura.externalReference?.trim() || '';
      if (!plano) plano = planoPeloValor(assinatura.value);
    } catch {
      // Sem a assinatura, segue com o que a cobrança trouxe.
    }
  }

  if (!slug) {
    return NextResponse.json({ received: true });
  }

  const atualizacao: {
    plan_status: 'ativa';
    plan?: ChurchPlan;
    updated_at: string;
  } = { plan_status: 'ativa', updated_at: new Date().toISOString() };
  if (plano) atualizacao.plan = plano;

  const { error } = await getSupabaseServer()
    .from('churches')
    .update(atualizacao)
    .eq('slug', slug);

  if (error) {
    // 500 faz o Asaas tentar entregar o evento de novo mais tarde.
    return NextResponse.json(
      { error: 'Não foi possível ativar o plano da igreja.' },
      { status: 500 },
    );
  }

  return NextResponse.json({ received: true, activated: slug });
}
