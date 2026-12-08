import { NextResponse } from 'next/server';
import { isAsaasConfigured } from '../../../../lib/asaas';

export const dynamic = 'force-dynamic';

// GET /api/asaas/status — diz ao navegador se o pagamento automático via
// Asaas está disponível (ASAAS_API_KEY configurada no servidor). A página
// de cadastro usa isso para mostrar ou esconder a opção automática, sem
// nunca expor a chave.
export async function GET() {
  return NextResponse.json({ disponivel: isAsaasConfigured() });
}
