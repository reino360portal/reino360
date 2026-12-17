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
  nome_en: string;
  valor: string;
  valor_en: string;
  onde: string;
  onde_en: string;
  descricao: string;
  descricao_en: string;
  inclui: string[];
  inclui_en: string[];
  qr: string;
  copiaECola: string;
}

export const PACOTES_ANUNCIO: PacoteAnuncio[] = [
  {
    id: 'destaque',
    nome: 'Destaque na página inicial',
    nome_en: 'Homepage featured spot',
    valor: 'R$ 299/mês',
    valor_en: 'R$ 299/month',
    onde: 'Banner grande logo abaixo da capa, na página inicial',
    onde_en: 'Large banner right below the cover, on the homepage',
    descricao:
      'O espaço mais visível do portal: todo mundo que entra no Reino360 vê o seu anúncio em primeiro lugar.',
    descricao_en:
      'The most visible spot on the portal: everyone who opens Reino360 sees your ad first.',
    inclui: [
      'Banner grande na página inicial',
      'Imagem e link do anunciante',
      'Exibição por 30 dias',
    ],
    inclui_en: [
      'Large banner on the homepage',
      'Advertiser’s image and link',
      'Shown for 30 days',
    ],
    qr: '/pix-anuncio-299.png',
    copiaECola:
      '00020226470014br.gov.bcb.pix0125reino360oficial@gmail.com5204000053039865406299.005802BR5908REINO3606010SANTA ROSA62170513REINO360AD2996304C563',
  },
  {
    id: 'menor-destaque',
    nome: 'Menos destaque',
    nome_en: 'Smaller spot',
    valor: 'R$ 199/mês',
    valor_en: 'R$ 199/month',
    onde: 'Cartões menores na página inicial, abaixo do banner de destaque',
    onde_en: 'Smaller cards on the homepage, below the featured banner',
    descricao:
      'Dois espaços menores na página inicial, para quem quer aparecer no portal por um valor menor que o destaque.',
    descricao_en:
      'Two smaller spots on the homepage, for those who want to appear on the portal for less than the featured spot.',
    inclui: [
      'Cartão na página inicial',
      'Imagem e link do anunciante',
      'Exibição por 30 dias',
    ],
    inclui_en: [
      'Card on the homepage',
      'Advertiser’s image and link',
      'Shown for 30 days',
    ],
    qr: '/pix-anuncio-199.png',
    copiaECola:
      '00020226470014br.gov.bcb.pix0125reino360oficial@gmail.com5204000053039865406199.005802BR5908REINO3606010SANTA ROSA62170513REINO360AD199630429E5',
  },
  {
    id: 'interna',
    nome: 'Página interna',
    nome_en: 'Inner page',
    valor: 'R$ 99/mês',
    valor_en: 'R$ 99/month',
    onde: 'Dentro das páginas do portal (TV, rádio, estudos, notícias e outras)',
    onde_en: 'Inside the portal’s pages (TV, radio, studies, news and others)',
    descricao:
      'Anúncio dentro das páginas do portal, visto por quem navega pelos conteúdos da igreja.',
    descricao_en:
      'An ad inside the portal’s pages, seen by people browsing the church content.',
    inclui: [
      'Anúncio em página interna do portal',
      'Imagem e link do anunciante',
      'Exibição por 30 dias',
    ],
    inclui_en: [
      'Ad on an inner page of the portal',
      'Advertiser’s image and link',
      'Shown for 30 days',
    ],
    qr: '/pix-anuncio-99.png',
    copiaECola:
      '00020226470014br.gov.bcb.pix0125reino360oficial@gmail.com520400005303986540599.005802BR5908REINO3606010SANTA ROSA62160512REINO360AD99630442F6',
  },
];
