// Produtos do TikTok Shopping indicados no portal Reino360.
// Os preços não puderam ser lidos (o TikTok exige login para mostrar),
// então os produtos entram sem preço: o visitante vê o preço ao abrir
// o link no TikTok. Para adicionar o preço depois, basta incluir o campo
// `preco` em cada produto e exibi-lo no cartão.
export type CategoriaProduto =
  | 'Camisetas Evangélicas'
  | 'Moda Feminina Evangélica'
  | 'Moda Masculina Evangélica'
  | 'Livros'
  | 'Bíblias'
  | 'Artigos';

export interface Produto {
  id: string;
  nome: string;
  categoria: CategoriaProduto;
  link: string;
  imagem: string;
}

export const CATEGORIAS: CategoriaProduto[] = [
  'Camisetas Evangélicas',
  'Moda Feminina Evangélica',
  'Moda Masculina Evangélica',
  'Livros',
  'Bíblias',
  'Artigos',
];

const IMG = (id: string) =>
  `https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/${id}~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg?dr=15584&t=555f072d&ps=933b5bde&shp=2408c917&shcp=32ce9e9e&idc=my&from=604555543`;

export const PRODUTOS: Produto[] = [
  // Camisetas Evangélicas
  {
    id: 'camiseta-joao-316',
    nome: 'Camiseta Masculina Cristã João 3:16',
    categoria: 'Camisetas Evangélicas',
    link: 'https://vt.tiktok.com/ZS95AvvArN5o5-KWOA6/',
    imagem: IMG('2d5592dc73a049d284cb613f48acf363'),
  },
  {
    id: 'camiseta-jesus-dry-fit',
    nome: 'Camiseta Jesus Cristo Dry Fit Premium',
    categoria: 'Camisetas Evangélicas',
    link: 'https://vt.tiktok.com/ZS95AcYdp41LA-RqQHS/',
    imagem: IMG('32f07798428442bfa2ec8acb95dfe7ea'),
  },
  {
    id: 'camiseta-feliz-nacao-salmo-33',
    nome: 'Camiseta Gospel Feliz é a Nação — Salmo 33:12',
    categoria: 'Camisetas Evangélicas',
    link: 'https://vt.tiktok.com/ZS95AcY2EKPht-BdZWt/',
    imagem: IMG('13f563752596470cb85298fd9c79ddaa'),
  },
  {
    id: 'camiseta-palavra-fe',
    nome: 'Camiseta Cristã Palavra Fé',
    categoria: 'Camisetas Evangélicas',
    link: 'https://vt.tiktok.com/ZS95AcrLC5UeW-NE3qH/',
    imagem:
      'https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/c5cfcd9c9c3e4901b31387eadc3cc6b6~tplv-o3syd03w52-resize-jpeg:800:800.jpeg?dr=15584&t=555f072d&ps=933b5bde&shp=2408c917&shcp=32ce9e9e&idc=my&from=604555543',
  },
  {
    id: 'camiseta-tua-graca-me-basta',
    nome: 'Camiseta Tua Graça Me Basta',
    categoria: 'Camisetas Evangélicas',
    link: 'https://vt.tiktok.com/ZS95AcydNHarg-ke0jX/',
    imagem: IMG('8440fe69edda4c5ab27490354f6e413f'),
  },
  {
    id: 'camiseta-um-dia-de-cada-vez',
    nome: 'Camiseta Um Dia de Cada Vez',
    categoria: 'Camisetas Evangélicas',
    link: 'https://vt.tiktok.com/ZS95AcPBRRL42-SrwwL/',
    imagem: IMG('84a4ff562d804cef9c71c68f0cc243af'),
  },
  {
    id: 'camiseta-jesus-gold-diamond',
    nome: 'Camiseta Jesus Gold Diamond com Coroa de Ouro',
    categoria: 'Camisetas Evangélicas',
    link: 'https://vt.tiktok.com/ZS95AcVQBdw8k-JcN3f/',
    imagem: IMG('811f529b8e754b1697359fef5efe73b2'),
  },
  // Moda Feminina Evangélica
  {
    id: 'camiseta-feminina-circulo-oracao',
    nome: 'Camiseta Feminina Círculo de Oração',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95AvKFfjqfJ-aVAQa/',
    imagem: IMG('eb8d2de522c3452a837e8b8b348c0491'),
  },
  {
    id: 'conjunto-blusa-poa-saia-midi',
    nome: 'Conjunto Moda Evangélica Blusa Poá e Saia Midi',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95AcQ8KdFQk-xgdoq/',
    imagem: IMG('f61f6b04a72c4f5d880d5706bfc56d14'),
  },
  {
    id: 'vestido-midi-duna-linho-cinto',
    nome: 'Vestido Midi Duna Linho com Cinto',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95Acq4QBBp7-asvOR/',
    imagem: IMG('5efcea61f085408796452c4dfaa3994a'),
  },
  {
    id: 'saia-plissada-alfaiataria',
    nome: 'Saia Plissada Alfaiataria',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95Acv3gf2x4-zXbYT/',
    imagem:
      'https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/df635aedabe74e5c8a1f823893d8802a~tplv-o3syd03w52-resize-jpeg:800:800.jpeg?dr=15584&t=555f072d&ps=933b5bde&shp=2408c917&shcp=32ce9e9e&idc=my&from=604555543',
  },
  {
    id: 'vestido-elegante-camisa-embutida',
    nome: 'Vestido Elegante com Camisa Embutida',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95A3JhbcE3q-Iif0x/',
    imagem: IMG('1f148a7d9ff2455b873ea171895b7d48'),
  },
  {
    id: 'vestido-sobretudo-angela',
    nome: 'Vestido Sobretudo Angela Manga Longa',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95A3eCA7cbY-5yNEa/',
    imagem: IMG('ee66e34dc4ba4f3a912066c741e3267e'),
  },
  {
    id: 'vestido-midi-plus-size-duna-linho',
    nome: 'Vestido Midi Plus Size Duna Linho',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95A3Y4ecYNA-G6Px3/',
    imagem: IMG('f7ba5178cca54679b34787134759238a'),
  },
  {
    id: 'saia-longa-couro-sintetico',
    nome: 'Saia Longa de Couro Sintético com Cinto',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95A3F77RDnY-VX0Fw/',
    imagem: IMG('b5d4c8f8815845029a67a8b9b37e7369'),
  },
  {
    id: 'vestido-midi-botoes-dourados',
    nome: 'Vestido Midi com Botões Dourados',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95A3rSuHh3R-0IuKG/',
    imagem: IMG('ebc2f8bf65094d5d96b040b28ac723e1'),
  },
  {
    id: 'conjunto-feminino-linho-premium',
    nome: 'Conjunto Feminino em Linho Premium com Cinto',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95A3Us139ht-BJAmK/',
    imagem: IMG('98c6a3972cfa493791db7031a30e2ed5'),
  },
  {
    id: 'blusa-feminina-social-poa',
    nome: 'Blusa Feminina Social Poá Gola Alta',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95A3xrWAoTX-KOFCD/',
    imagem: IMG('10712f7f52c0478ba96c8ad9d333ad69'),
  },
  {
    id: 'vestido-feminino-longo-bolso',
    nome: 'Vestido Feminino Evangélico Longo com Bolso',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95A3QnbSe6m-FEe8Y/',
    imagem: IMG('34e2e07b0fa34366977fb9e95cb2e0dd'),
  },
  // Bíblias
  {
    id: 'biblia-glitter-rosa-feminina',
    nome: 'Bíblia Sagrada Evangélica Glitter Rosa Feminina',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95ATwbH3DAP-lnYuY/',
    imagem: IMG('25799440fb9c45f0a53a1ba405e3df3f'),
  },
  {
    id: 'biblia-masculina-preta-leao-nvi',
    nome: 'Bíblia Sagrada Masculina Preta Leão NVI',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AwdB9K1M6-wI9zI/',
    imagem: IMG('19b0230350fe42469b8eefdcd69bded9'),
  },
  {
    id: 'biblia-abas-adesivas-flores-aquarela',
    nome: 'Bíblia Sagrada com Abas Adesivas Flores Aquarela',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AwRFLoosX-Xscwy/',
    imagem: IMG('e0962f6b61aa4df69e85b3be7456eded'),
  },
  {
    id: 'biblia-estudo-cotidiano-homem',
    nome: 'Bíblia de Estudo para o Cotidiano do Homem',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95Aw6UfrNL2-BvoNL/',
    imagem: IMG('fdcdcec1f6d44c0db3dbb724aa947463'),
  },
  {
    id: 'biblia-iluminada-letras-hiper-gigante',
    nome: 'Bíblia Sagrada Iluminada Letras Hiper Gigante',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AwPDUScoT-8ZaBF/',
    imagem: IMG('e30687e10068474b9c5864cc711f807c'),
  },
  {
    id: 'biblia-abas-adesivas-yeshua',
    nome: 'Bíblia Sagrada com Abas Adesivas Yeshua',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AwC73sCLw-XuoTn/',
    imagem: IMG('12ebff5d4def4bcb8dd13e77103ec4bc'),
  },
  {
    id: 'biblia-preta-harpa-corinhos',
    nome: 'Bíblia Sagrada Evangélica Preta Harpa e Corinhos',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AwbKu2nge-VLEW1/',
    imagem: IMG('22769b20e9204d16979a72eafa486bee'),
  },
  {
    id: 'biblia-abas-adesivas-raio-azul',
    nome: 'Bíblia Sagrada com Abas Adesivas Raio Azul',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AwbVQASGR-LO0Xw/',
    imagem: IMG('8acac222fde648adb27a11804450d698'),
  },
  {
    id: 'biblia-rosa-harpa-corinhos-full-color',
    nome: 'Bíblia Sagrada Rosa Harpa e Corinhos Full Color',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AwvRPPtQ8-oNZbB/',
    imagem: IMG('3b0cd292be73477693e64fdaa577bb9c'),
  },
  {
    id: 'biblia-hipergigante-luxo-bicolor-caramelo',
    nome: 'Bíblia Sagrada Hipergigante Luxo Bicolor Caramelo',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AK6yGQe8f-jwD4O/',
    imagem: IMG('94047c519d274acba52aebb698751982'),
  },
  {
    id: 'biblia-capa-flexivel-couro-marrom-ntlh',
    nome: 'Bíblia Sagrada Capa Flexível Couro Marrom NTLH',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AE1xC7vBv-SrvpF/',
    imagem: IMG('dfa305cf9a52446d8bd6c9a660714bb5'),
  },
  {
    id: 'kit-casal-biblia-estudo-cotidiano',
    nome: 'Kit Casal Bíblia de Estudo para o Cotidiano',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AE8NSF1xD-ZQI73/',
    imagem: IMG('0267600b1f5644c08aa44b4031e5bb3b'),
  },
  {
    id: 'biblia-cor-marrom-letra-gigante',
    nome: 'Bíblia Cor Marrom Letra Gigante Capa Semi Flexível',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AE6YSjtrL-wIXez/',
    imagem: IMG('6dfd034ae10b4948a4cfd9922417220c'),
  },
  {
    id: 'biblia-feminina-jumbo-luxo-lady-lilas',
    nome: 'Bíblia Sagrada Feminina Jumbo Luxo Lady Lilás',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AEhJm1vyd-7dkXP/',
    imagem: IMG('f9afb22ba8d24ab189eb683ddcaa0c31'),
  },
  {
    id: 'biblia-rc-slim-harpa-luxo-marrom',
    nome: 'Bíblia Sagrada RC Slim com Harpa Luxo Marrom',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AEfYtXuFS-EuJgC/',
    imagem: IMG('7d29f2a59cb24fdc967512dad503beae'),
  },
  {
    id: 'biblia-couro-soft-acf-capa-marrom',
    nome: 'Bíblia Sagrada Couro Soft ACF Capa Marrom',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AEmY7dABa-c78gk/',
    imagem: 'https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/4e9728cf2a2348c48715b6ea35313ac3~tplv-o3syd03w52-resize-jpeg:800:800.jpeg?dr=15584&t=555f072d&ps=933b5bde&shp=2408c917&shcp=32ce9e9e&idc=my&from=604555543',
  },
  {
    id: 'biblia-harpa-alca-corrente-ziper',
    nome: 'Bíblia com Harpa Alça Corrente Zíper Bolso Externo',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AEqsHamGM-8uxxh/',
    imagem: IMG('a5954454b66b4d17a816d35b99b3a704'),
  },
  {
    id: 'caneca-seja-forte-e-corajosa',
    nome: 'Caneca Personalizada Seja Forte e Corajosa',
    categoria: 'Artigos',
    link: 'https://vt.tiktok.com/ZS95AEtNWyK1o-0H05A/',
    imagem: IMG('419e1a37e49c4874935b7b64cbb1066b'),
  },
  {
    id: 'camiseta-feminina-e-tudo-sobre-ele',
    nome: 'Camiseta Feminina É Tudo Sobre Ele Yeshua',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95AEvU3jEea-qe3BI/',
    imagem: 'https://p19-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/b89d0cdfcfec4dbaae3667985ad484f6~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg?dr=15584&t=555f072d&ps=933b5bde&shp=2408c917&shcp=32ce9e9e&idc=my&from=604555543',
  },
  {
    id: 'devocional-criancas-com-deus',
    nome: 'Devocional Crianças com Deus — 365 Dias de Descobertas',
    categoria: 'Livros',
    link: 'https://vt.tiktok.com/ZS95AE3VqTvt3-MqTC1/',
    imagem: IMG('8bff9fd1652e44b0a3e9744dcf246187'),
  },
  {
    id: 'kit-10-canetas-marcador-pagina',
    nome: 'Kit 10 Canetas com Marcador de Página Bíblico',
    categoria: 'Artigos',
    link: 'https://vt.tiktok.com/ZS95AEEv9wcNd-jGhdN/',
    imagem: IMG('aac3f411e7fb41b48a04ffd92966b46c'),
  },
  {
    id: 'copo-garrafa-termica-900ml',
    nome: 'Copo Garrafa Térmica 900ml Frase Religiosa',
    categoria: 'Artigos',
    link: 'https://vt.tiktok.com/ZS95AodXvnrVP-qasoV/',
    imagem: IMG('7e1c8f3412f2430ea51a0efe6ec8d3ad'),
  },
  {
    id: 'conjunto-feminino-alfaiataria-modesta',
    nome: 'Conjunto Feminino Alfaiataria Modesta Saia Longa e Blusa',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95AoLX578Rb-RF8BU/',
    imagem: IMG('ee463922591348a2b668dcff6408237c'),
  },
  {
    id: 'combo-caneca-biblia-nvi-rosa-flor',
    nome: 'Combo Caneca + Bíblia Sagrada NVI Rosa Flor',
    categoria: 'Bíblias',
    link: 'https://vt.tiktok.com/ZS95AoBjHPrc8-ZCqs8/',
    imagem: IMG('48db6b08e0ce4efcb4770c266625beac'),
  },
  {
    id: 'quarto-de-guerra-para-mulheres',
    nome: 'Quarto de Guerra para Mulheres',
    categoria: 'Livros',
    link: 'https://vt.tiktok.com/ZS95AoUea9Vch-p8fiy/',
    imagem: IMG('c96b1898ae234387a70fc0ddfe48132b'),
  },
  {
    id: 'devocional-2027-mulheres-365-dias',
    nome: 'Devocional 2027 Mulheres — 365 Dias ao Lado de Deus',
    categoria: 'Livros',
    link: 'https://vt.tiktok.com/ZS95AoPsVV7Ye-NMwg6/',
    imagem: IMG('9d963d82a80c4763bdd3465402a09fc7'),
  },
  {
    id: 'veu-ccb-luxo-mod-bico',
    nome: 'Véu CCB Congregação Cristã Luxo Mod Bico',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95AomNjTxf3-4LIpi/',
    imagem: IMG('b29630deb4bd479ead667b1b9fab7ad3'),
  },
  {
    id: 'caneca-crista-versiculo-floral-325ml',
    nome: 'Caneca Cristã com Versículo Bíblico Floral 325ml',
    categoria: 'Artigos',
    link: 'https://vt.tiktok.com/ZS95AobP9tU7e-wk6rY/',
    imagem: IMG('1f2f49ebd19d44ad92456caf21125022'),
  },
  {
    id: 'pote-com-versiculos-biblicos',
    nome: 'Pote com Versículos Bíblicos — Pote da Esperança',
    categoria: 'Artigos',
    link: 'https://vt.tiktok.com/ZS95Ao7ndcXpv-0gkfR/',
    imagem: IMG('d134c2328d804caea0c120352626faea'),
  },
  {
    id: 'enfeite-decorativo-foi-por-voce',
    nome: 'Enfeite Decorativo Cristão Foi Por Você',
    categoria: 'Artigos',
    link: 'https://vt.tiktok.com/ZS95AoTHCdKo8-Sy9wD/',
    imagem: IMG('90845b4a70da4695bc9d045e36a7feb7'),
  },
  {
    id: 'bone-jesus-salva-unissex',
    nome: 'Boné Jesus Salva Unissex Aba Curva Ajustável',
    categoria: 'Moda Masculina Evangélica',
    link: 'https://vt.tiktok.com/ZS95D11jLtq4q-lw6oX/',
    imagem: IMG('7280d957f64247c898204f48d76aa2c2'),
  },
  {
    id: 'cafe-com-deus-pai-2026',
    nome: 'Café com Deus Pai 2026',
    categoria: 'Livros',
    link: 'https://vt.tiktok.com/ZS95D1Y3fdhpD-ZIpfE/',
    imagem: IMG('ab0816cf60114c418cc02f6ae416dd61'),
  },
  {
    id: 'cafe-com-deus-pai-6a-edicao',
    nome: 'Livro Café com Deus Pai — 6ª Edição Vol. 6',
    categoria: 'Livros',
    link: 'https://vt.tiktok.com/ZS95D1NQR8NbP-5DMxF/',
    imagem: 'https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/795fe20ed92744a6b7c0a2f85591f02c~tplv-o3syd03w52-resize-jpeg:800:800.jpeg?dr=15584&t=555f072d&ps=933b5bde&shp=2408c917&shcp=32ce9e9e&idc=my&from=604555543',
  },
  {
    id: 'devocional-cafe-com-deus-pai-2025',
    nome: 'Devocional Café com Deus Pai — Edição 2025',
    categoria: 'Livros',
    link: 'https://vt.tiktok.com/ZS95D1ksep4Ek-z4CG7/',
    imagem: IMG('b19d5e444f954d8da25e55b1e594046c'),
  },
  {
    id: 'caneca-alca-rosa-flores',
    nome: 'Caneca Alça Rosa Flores Rosas Lindas',
    categoria: 'Artigos',
    link: 'https://vt.tiktok.com/ZS95DeKD4f6qo-X4PW0/',
    imagem: IMG('3d686879720f417f98a99fc63c5558c5'),
  },
  {
    id: 'vestido-midi-malha-rodado-plus-size',
    nome: 'Vestido Midi em Malha Rodado 4 Botões e Cinto Plus Size',
    categoria: 'Moda Feminina Evangélica',
    link: 'https://vt.tiktok.com/ZS95DdjeVQo64-VJwqf/',
    imagem: IMG('eceae8634b3a4b8b8b113fc3899ef0e8'),
  },
];
