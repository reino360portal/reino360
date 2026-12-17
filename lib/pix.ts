// Pagamento da assinatura via Pix (QR Code estático + copia e cola).
// Chave Pix do portal: reino360oficial@gmail.com (criada por Waldir em 2026-12-05).
// Os códigos foram gerados no padrão BR Code (EMV) do Banco Central, com
// valor fixo por plano. O pagamento cai direto na conta da chave Pix; a
// liberação do plano é manual: a igreja envia o comprovante para
// reino360oficial@gmail.com e o plano é ativado no painel.
import type { ChurchPlan } from './types';

export interface PixPlano {
  plano: ChurchPlan;
  nome: string;
  valor: string;
  valor_en: string;
  qr: string;
  copiaECola: string;
}

export const PIX_CHAVE = 'reino360oficial@gmail.com';
export const PIX_COMPROVANTE_EMAIL = 'reino360oficial@gmail.com';

export const PIX_PLANOS: Record<ChurchPlan, PixPlano> = {
  pro: {
    plano: 'pro',
    nome: 'Pro',
    valor: 'R$ 29,99/mês',
    valor_en: 'R$ 29.99/month',
    qr: '/pix-pro.png',
    copiaECola:
      '00020226470014br.gov.bcb.pix0125reino360oficial@gmail.com520400005303986540529.995802BR5908REINO3606010SANTA ROSA62150511REINO360PRO63044DD0',
  },
  master: {
    plano: 'master',
    nome: 'Master',
    valor: 'R$ 59,99/mês',
    valor_en: 'R$ 59.99/month',
    qr: '/pix-master.png',
    copiaECola:
      '00020226470014br.gov.bcb.pix0125reino360oficial@gmail.com520400005303986540559.995802BR5908REINO3606010SANTA ROSA62180514REINO360MASTER63045402',
  },
};
