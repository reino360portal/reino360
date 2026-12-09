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
    id: 'globo-especial-gospel-fe-em-cena',
    church_id: '',
    church_name: 'Reino360',
    title:
      "Globo exibe especial gospel 'Fé em Cena' com Aline Barros, Gabriela Rocha, Thalles Roberto e Fernandinho no Dia da Bíblia",
    summary:
      'A TV Globo vai exibir no dia 13 de dezembro, logo após o Fantástico, o especial inédito Fé em Cena, reunindo quatro dos maiores nomes da música gospel do país. A atração também poderá ser acompanhada ao vivo e de graça pelo Globoplay.',
    content:
      'A programação de fim de ano da TV Globo terá um especial gospel inédito: o programa Fé em Cena vai reunir Aline Barros, Gabriela Rocha, Thalles Roberto e Fernandinho no mesmo palco. A exibição está marcada para o dia 13 de dezembro, logo após o Fantástico — data que coincide com o Dia da Bíblia, celebrado no segundo domingo de dezembro.\\n\\nGravado nos Estúdios Globo, o especial conta com banda, coral e plateia, e traz novas interpretações de grandes sucessos da música cristã, além de apresentações conjuntas e duetos inéditos entre os quatro artistas. Para a emissora, o encontro celebra a força, a diversidade e a relevância da música gospel na cultura brasileira.\\n\\nQuem não estiver diante da TV poderá acompanhar tudo ao vivo e gratuitamente pelo Globoplay. O especial gospel abre a sequência de programas musicais de fim de ano da emissora.',
    source_url: null,
    source_name: 'NT Gospel',
    published_at: '2026-12-09T11:00:00.000Z',
    created_at: '2026-12-09T11:00:00.000Z',
  },
  {
    id: 'reveillon-rio-palco-gospel-leme',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Réveillon do Rio terá palco gospel pelo terceiro ano, com Maria Marçal, Samuel Eleotério e mensagem do pastor Cláudio Duarte',
    summary:
      'O Palco Leme, entre Copacabana e o Leme, receberá shows gospel gratuitos na noite da virada, com expectativa de público acima de 100 mil pessoas. Maria Marçal e Samuel Eleotério estão entre as atrações confirmadas.',
    content:
      'A música gospel está confirmada pelo terceiro ano consecutivo na programação oficial do Réveillon do Rio de Janeiro. O Palco Leme, montado na altura da Avenida Princesa Isabel, na divisa entre Copacabana e o Leme, terá apresentações gratuitas durante toda a noite da virada, com expectativa de reunir mais de 100 mil pessoas.\\n\\nEntre as atrações confirmadas pela Prefeitura estão Maria Marçal, Samuel Eleotério, Alex Lúcio e o grupo Marcados Pagode Gospel. A programação começa às 18h com o DJ Marcelo Araújo e, no intervalo dos shows, o pastor Cláudio Duarte retorna ao palco pelo terceiro ano seguido para conduzir uma mensagem de fé e esperança para o novo ano.\\n\\nAlém dos shows, voluntários atuarão no evento em parceria com a Sociedade Bíblica do Brasil (SBB), unindo celebração, evangelismo e a distribuição da Palavra na maior festa de ano-novo do país.',
    source_url: null,
    source_name: 'AN9',
    published_at: '2026-12-09T11:00:00.000Z',
    created_at: '2026-12-09T11:00:00.000Z',
  },
  {
    id: 'uma-so-voz-belo-horizonte',
    church_id: '',
    church_name: 'Reino360',
    title:
      "Seis movimentos cristãos se unem no evento 'Uma Só Voz' na Praça da Liberdade, em Belo Horizonte",
    summary:
      'No dia 12 de dezembro, a Praça da Liberdade recebe um grande encontro gospel gratuito reunindo seis movimentos cristãos, como parte das comemorações dos 129 anos de Belo Horizonte e do Natal da Mineiridade.',
    content:
      'Seis movimentos cristãos vão realizar juntos o evento gospel Uma Só Voz, no dia 12 de dezembro, das 16h30 às 21h30, na Praça da Liberdade, em Belo Horizonte. O encontro faz parte da programação do Natal da Mineiridade e das comemorações pelos 129 anos da capital mineira.\\n\\nParticipam da iniciativa os movimentos Abundante, Adoração Pública, Aviva, Fire Up, Oni e Projeto Luz. A proposta é celebrar a fé em unidade, sem ênfase em denominações específicas, com momentos de louvor e adoração abertos a toda a cidade.\\n\\nCom entrada gratuita, o evento é voltado especialmente ao público jovem e promete transformar um dos cartões-postais de Belo Horizonte em um grande altar de adoração ao ar livre.',
    source_url: null,
    source_name: 'O Tempo',
    published_at: '2026-12-09T11:00:00.000Z',
    created_at: '2026-12-09T11:00:00.000Z',
  },
  {
    id: 'aviva-diadema-nicoli-eyshila',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Aviva Diadema reúne milhares de pessoas em festival cristão com Nicoli Francini e Eyshila',
    summary:
      'O festival Aviva Diadema reuniu milhares de pessoas no sábado (5) com shows de duas gerações da música gospel: a revelação Nicoli Francini e a veterana Eyshila, com mais de três décadas de trajetória.',
    content:
      'Milhares de pessoas acompanharam, no sábado, dia 5 de dezembro, os shows do Aviva Diadema – Festival de Difusão Cultural Cristã. A programação reuniu no mesmo palco duas gerações da música gospel brasileira.\\n\\nA cantora Nicoli Francini, vencedora do Troféu Rede Gospel na categoria Revelação, encantou o público com seu carisma e com canções do álbum A Igreja Vai Subir, em que transforma experiências pessoais em pop gospel. Já Eyshila trouxe ao festival mais de três décadas de ministério, com sucessos como Fiel a Mim e Nada Pode Calar um Adorador.\\n\\nO evento contou com o apoio da Prefeitura de Diadema, da Associação Paulista dos Amigos da Arte (APAA) e do Governo do Estado de São Paulo, por meio da Secretaria da Cultura, Economia e Indústria Criativas.',
    source_url: null,
    source_name: 'Portal Inova Gospel News',
    published_at: '2026-12-09T11:00:00.000Z',
    created_at: '2026-12-09T11:00:00.000Z',
  },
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
