import { NextResponse } from 'next/server';
import {
  criarAssinaturaAsaas,
  criarClienteAsaas,
  isAsaasConfigured,
  listarCobrancasDaAssinatura,
  obterPixDaCobranca,
} from '../../../../lib/asaas';
import type { ChurchPlan } from '../../../../lib/types';

export const dynamic = 'force-dynamic';

interface AssinaturaBody {
  nome?: string;
  email?: string;
  cpfCnpj?: string;
  plano?: string;
  slug?: string;
}

// POST /api/asaas/assinatura — cria o cliente e a assinatura mensal da
// igreja no Asaas e devolve o Pix (QR Code + copia e cola) da primeira
// cobrança. Corpo: { nome, email, cpfCnpj?, plano: 'pro'|'master', slug }.
// O slug vai como externalReference da assinatura: quando o pagamento cai,
// o webhook (/api/asaas/webhook) usa esse slug para ativar o plano.
export async function POST(request: Request) {
  if (!isAsaasConfigured()) {
    return NextResponse.json(
      { error: 'Pagamento automático ainda não configurado no servidor.' },
      { status: 503 },
    );
  }

  let body: AssinaturaBody;
  try {
    body = (await request.json()) as AssinaturaBody;
  } catch {
    return NextResponse.json({ error: 'Corpo inválido.' }, { status: 400 });
  }

  const nome = typeof body.nome === 'string' ? body.nome.trim() : '';
  const slug = typeof body.slug === 'string' ? body.slug.trim() : '';
  const plano = body.plano === 'master' ? 'master' : 'pro';
  if (!nome || !slug) {
    return NextResponse.json(
      { error: 'Faltam o nome e o slug da igreja.' },
      { status: 400 },
    );
  }

  try {
    const cliente = await criarClienteAsaas({
      nome,
      email: typeof body.email === 'string' ? body.email.trim() : undefined,
      cpfCnpj:
        typeof body.cpfCnpj === 'string'
          ? body.cpfCnpj.replace(/\D/g, '')
          : undefined,
    });

    const assinatura = await criarAssinaturaAsaas({
      customerId: cliente.id,
      plano: plano as ChurchPlan,
      slug,
    });

    const cobrancas = await listarCobrancasDaAssinatura(assinatura.id);
    const primeira = cobrancas[0];
    const pix = primeira ? await obterPixDaCobranca(primeira.id) : null;

    return NextResponse.json({
      assinaturaId: assinatura.id,
      cobrancaId: primeira?.id ?? null,
      invoiceUrl: primeira?.invoiceUrl ?? null,
      pix: pix
        ? { copiaECola: pix.payload, qrCodeImagem: pix.encodedImage }
        : null,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Não foi possível criar a assinatura no Asaas.',
      },
      { status: 502 },
    );
  }
}
