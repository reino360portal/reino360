// Lojas parceiras do portal (programa de afiliados Lomadee).
// Os links são os links de afiliado do Waldir: quem compra por eles
// gera comissão para o portal sem pagar nada a mais por isso.
// A faixa da página inicial usa a primeira loja da lista e a aba
// "Casa e Utilidades" da página de produtos mostra todas.
export interface LojaParceira {
  id: string;
  nome: string;
  descricao: string;
  link: string;
  rotuloBotao: string;
}

export const LOJAS_PARCEIRAS: LojaParceira[] = [
  {
    id: 'brinox',
    nome: 'Brinox',
    descricao:
      'Panelas, utensílios e utilidades para a sua cozinha e a sua casa.',
    link: 'https://lmdee.link/AWcVLyHzhzSt',
    rotuloBotao: 'Ver ofertas',
  },
];
