import type { PublicNewsItem } from './churches';

// Notícias do próprio portal Reino360 (redação do portal, não de uma
// igreja). Ficam no código do site e aparecem na página /noticias junto
// com as notícias das igrejas. church_name "Reino360" identifica a origem.
export interface NoticiaPortal extends PublicNewsItem {
  source_name: string | null;
}

const PUBLICADA = '2026-12-07T12:00:00.000Z';

export const NOTICIAS_PORTAL: NoticiaPortal[] = [
  {
    id: 'culto-nas-ruinas-tupancireta',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Culto nas ruínas: fiéis da Assembleia de Deus de Tupanciretã louvam a Deus após temporal destruir o templo',
    summary:
      'Um forte temporal destruiu o templo da Assembleia de Deus em Tupanciretã (RS) no dia 20 de novembro. Dias depois, os membros se reuniram nas ruínas do templo para um culto de gratidão a Deus.',
    content:
      'O templo da Assembleia de Deus em Tupanciretã, no Rio Grande do Sul, foi destruído por um forte temporal no dia 20 de novembro de 2026. O telhado e parte da estrutura desabaram, e o local ficou em ruínas.\n\nMas a igreja não parou. No dia 29 de novembro, os membros se reuniram no meio dos escombros do templo para realizar um culto ao ar livre. Com cadeiras sobre os destroços e instrumentos simples, a congregação cantou, orou e agradeceu a Deus — mostrando que a igreja não é o prédio: é o povo.\n\nA cena emocionou quem viu as imagens e se espalhou pelas redes sociais como um testemunho de fé e perseverança: mesmo sem templo, a igreja segue de pé.',
    source_url: null,
    source_name: 'NT Gospel',
    published_at: PUBLICADA,
    created_at: PUBLICADA,
  },
  {
    id: 'senado-proibe-alterar-texto-da-biblia',
    church_id: '',
    church_name: 'Reino360',
    title: 'Senado aprova projeto que proíbe alterar o texto da Bíblia',
    summary:
      'O Senado Federal aprovou o projeto de lei que proíbe a alteração do texto da Bíblia Sagrada. A proposta segue agora para a decisão do presidente da República.',
    content:
      'O Senado Federal aprovou o projeto que proíbe alterar o texto da Bíblia Sagrada em publicações no Brasil. Pela proposta, as editoras ficam impedidas de modificar, suprimir ou acrescentar trechos ao texto bíblico, preservando a integridade das Escrituras nas edições publicadas no país.\n\nO projeto foi celebrado por parlamentares da bancada cristã e por líderes evangélicos e católicos, que veem na medida uma proteção ao texto sagrado e à liberdade religiosa.\n\nCom a aprovação no Senado, a decisão final está agora com o presidente da República, que pode sancionar ou vetar a proposta.',
    source_url: null,
    source_name: 'Agência Senado',
    published_at: PUBLICADA,
    created_at: PUBLICADA,
  },
  {
    id: 'igreja-porto-alegre-liberta-familias-paquistao',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Igreja de Porto Alegre levanta oferta e liberta quatro famílias escravizadas em fábrica de tijolos no Paquistão',
    summary:
      'Uma oferta levantada pela igreja O Brasil para Cristo, de Porto Alegre (RS), pagou as dívidas de quatro famílias cristãs que viviam em situação de escravidão em uma fábrica de tijolos no Paquistão.',
    content:
      'Quatro famílias cristãs que viviam em situação de escravidão por dívidas em uma fábrica de tijolos no Paquistão foram libertadas graças a uma oferta levantada no Brasil. A igreja O Brasil para Cristo, de Porto Alegre (RS), mobilizou os membros e arrecadou o valor necessário para quitar as dívidas que prendiam as famílias à fábrica.\n\nNo Paquistão, é comum que famílias pobres — muitas delas cristãs — fiquem presas por anos a dívidas com donos de olarias, trabalhando em condições desumanas para pagar valores que nunca diminuem.\n\nCom as dívidas pagas, as quatro famílias foram libertadas e puderam recomeçar a vida. Um exemplo de como a generosidade de uma igreja local pode atravessar o oceano e mudar destinos.',
    source_url: null,
    source_name: 'Guiame',
    published_at: PUBLICADA,
    created_at: PUBLICADA,
  },
];

export function getNoticiaPortal(id: string): NoticiaPortal | null {
  return NOTICIAS_PORTAL.find((n) => n.id === id) ?? null;
}
