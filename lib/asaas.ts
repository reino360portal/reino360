// Cliente server-side mínimo da API do Asaas (gateway de pagamento).
// Usado para cobrar a assinatura das igrejas de forma automática: cria o
// cliente, cria a assinatura mensal via Pix e lê as cobranças geradas.
// O webhook (app/api/asaas/webhook) ativa o plano quando o pagamento cai.
//
// A chave de API é lida SOMENTE da variável de ambiente ASAAS_API_KEY
// (configurada na Vercel, nunca no navegador nem no Git). Sem ela, todas
// as funções lançam um erro claro e o portal segue no fluxo manual de Pix
// (lib/pix.ts).
import type { ChurchPlan } from './types';

const ASAAS_BASE_URL = 'https://api.asaas.com/v3';

// Valor mensal de cada plano, em reais (mesmos valores do Pix manual).
export const ASAAS_VALOR_PLANO: Record<ChurchPlan, number> = {
  pro: 29.99,
  master: 59.99,
};

export function isAsaasConfigured(): boolean {
  return Boolean(process.env.ASAAS_API_KEY);
}

function apiKey(): string {
  const key = process.env.ASAAS_API_KEY;
  if (!key) {
    throw new Error(
      'ASAAS_API_KEY não configurada no servidor. Configure a variável na Vercel para ativar o pagamento automático.',
    );
  }
  return key;
}

interface AsaasErrorBody {
  errors?: { code?: string; description?: string }[];
}

async function asaasFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${ASAAS_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      access_token: apiKey(),
      ...(init?.headers ?? {}),
    },
    cache: 'no-store',
  });
  const data = (await res.json().catch(() => null)) as
    | (T & AsaasErrorBody)
    | null;
  if (!res.ok) {
    const mensagens = data?.errors
      ?.map((e) => e.description)
      .filter(Boolean)
      .join('; ');
    throw new Error(
      mensagens || `O Asaas respondeu HTTP ${res.status} em ${path}.`,
    );
  }
  return data as T;
}

export interface AsaasCustomer {
  id: string;
  name?: string;
  email?: string;
}

export interface AsaasSubscription {
  id: string;
  customer: string;
  billingType: string;
  value: number;
  cycle: string;
  status?: string;
  externalReference?: string;
}

export interface AsaasPayment {
  id: string;
  subscription?: string;
  externalReference?: string;
  value: number;
  status: string;
  billingType?: string;
  invoiceUrl?: string;
}

export interface AsaasPixQrCode {
  // Imagem do QR Code em base64 (PNG), pronta para <img src="data:...">.
  encodedImage: string;
  // Código Pix copia e cola.
  payload: string;
  expirationDate?: string;
}

// Cria o cliente (a igreja pagante) no Asaas. Um cliente por igreja.
export async function criarClienteAsaas(input: {
  nome: string;
  email?: string;
  cpfCnpj?: string;
}): Promise<AsaasCustomer> {
  return asaasFetch<AsaasCustomer>('/customers', {
    method: 'POST',
    body: JSON.stringify({
      name: input.nome,
      email: input.email || undefined,
      cpfCnpj: input.cpfCnpj || undefined,
    }),
  });
}

// Cria a assinatura mensal via Pix do plano escolhido. O slug da igreja vai
// no externalReference: é por ele que o webhook encontra a igreja e ativa o
// plano quando o pagamento é confirmado.
export async function criarAssinaturaAsaas(input: {
  customerId: string;
  plano: ChurchPlan;
  slug: string;
}): Promise<AsaasSubscription> {
  const hoje = new Date().toISOString().slice(0, 10); // AAAA-MM-DD
  const nomePlano = input.plano === 'master' ? 'Master' : 'Pro';
  return asaasFetch<AsaasSubscription>('/subscriptions', {
    method: 'POST',
    body: JSON.stringify({
      customer: input.customerId,
      billingType: 'PIX',
      value: ASAAS_VALOR_PLANO[input.plano],
      nextDueDate: hoje,
      cycle: 'MONTHLY',
      description: `Reino360 — assinatura plano ${nomePlano}`,
      externalReference: input.slug,
    }),
  });
}

// Consulta uma assinatura (o webhook usa para achar o slug/plano quando a
// cobrança não traz o externalReference).
export async function consultarAssinaturaAsaas(
  subscriptionId: string,
): Promise<AsaasSubscription> {
  return asaasFetch<AsaasSubscription>(`/subscriptions/${subscriptionId}`);
}

// Lista as cobranças geradas por uma assinatura (a primeira é a do mês atual).
export async function listarCobrancasDaAssinatura(
  subscriptionId: string,
): Promise<AsaasPayment[]> {
  const resp = await asaasFetch<{ data?: AsaasPayment[] }>(
    `/subscriptions/${subscriptionId}/payments`,
  );
  return resp.data ?? [];
}

// Consulta uma cobrança para saber se foi paga (status RECEIVED/CONFIRMED).
export async function consultarCobrancaAsaas(
  paymentId: string,
): Promise<AsaasPayment> {
  return asaasFetch<AsaasPayment>(`/payments/${paymentId}`);
}

// Busca o QR Code e o copia e cola do Pix de uma cobrança.
export async function obterPixDaCobranca(
  paymentId: string,
): Promise<AsaasPixQrCode> {
  return asaasFetch<AsaasPixQrCode>(`/payments/${paymentId}/pixQrCode`);
}
