// Anúncios pagos no Reino360.
// Preços definidos por Waldir em 2026-12-05:
// - Destaque na página inicial: R$ 299/mês (1 espaço grande, o mais visível)
// - Menos destaque: R$ 199/mês (2 espaços menores na página inicial)
// - Página interna: R$ 99/mês (anúncios dentro das páginas do portal)
// Pagamento via Pix (QR Code estático + copia e cola), mesma chave Pix do
// portal (reino360oficial@gmail.com). Os payloads seguem o padrão BR Code
// (EMV) do Banco Central; o CRC16-CCITT foi validado reproduzindo o payload
// Pro existente (termina em 63044DD0). A liberação do anúncio é manual: o
// anunciante envia o comprovante e o material (imagem e link) para
// reino360oficial@gmail.com.

export type PacoteAnuncioId = 'destaque' | 'menor-destaque' | 'interna';

export interface PacoteAnuncio {
  id: PacoteAnuncioId;
  nome: string;
  valor: string;
  onde: string;
  descricao: string;
  inclui: string[];
  qr: string;
  copiaECola: string;
}

export const PACOTES_ANUNCIO: PacoteAnuncio[] = [
  {
    id: 'destaque',
    nome: 'Destaque na página inicial',
    valor: 'R$ 299/mês',
    onde: 'Banner grande logo abaixo da capa, na página inicial',
    descricao:
      'O espaço mais visível do portal: todo mundo que entra no Reino360 vê o seu anúncio em primeiro lugar.',
    inclui: [
      'Banner grande na página inicial',
      'Imagem e link do anunciante',
      'Exibição por 30 dias',
    ],
    qr: '/pix-anuncio-299.png',
    copiaECola:
      '00020226470014br.gov.bcb.pix0125reino360oficial@gmail.com5204000053039865406299.005802BR5908REINO3606010SANTA ROSA62170513REINO360AD2996304C563',
  },
  {
    id: 'menor-destaque',
    nome: 'Menos destaque',
    valor: 'R$ 199/mês',
    onde: 'Cartões menores na página inicial, abaixo do banner de destaque',
    descricao:
      'Dois espaços menores na página inicial, para quem quer aparecer no portal por um valor menor que o destaque.',
    inclui: [
      'Cartão na página inicial',
      'Imagem e link do anunciante',
      'Exibição por 30 dias',
    ],
    qr: '/pix-anuncio-199.png',
    copiaECola:
      '00020226470014br.gov.bcb.pix0125reino360oficial@gmail.com5204000053039865406199.005802BR5908REINO3606010SANTA ROSA62170513REINO360AD199630429E5',
  },
  {
    id: 'interna',
    nome: 'Página interna',
    valor: 'R$ 99/mês',
    onde: 'Dentro das páginas do portal (TV, rádio, estudos, notícias e outras)',
    descricao:
      'Anúncio dentro das páginas do portal, visto por quem navega pelos conteúdos da igreja.',
    inclui: [
      'Anúncio em página interna do portal',
      'Imagem e link do anunciante',
      'Exibição por 30 dias',
    ],
    qr: '/pix-anuncio-99.png',
    copiaECola:
      '00020226470014br.gov.bcb.pix0125reino360oficial@gmail.com520400005303986540599.005802BR5908REINO3606010SANTA ROSA62160512REINO360AD99630442F6',
  },
];
