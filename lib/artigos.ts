// Artigos do portal Reino360: textos de fé e vida cristã para ler e
// compartilhar. Conteúdo próprio do portal.
export interface Artigo {
  slug: string;
  titulo: string;
  resumo: string;
  versiculo: string;
  referencia: string;
  paragrafos: string[];
  livro?: boolean;
}

export const ARTIGOS: Artigo[] = [
  {
    slug: 'a-guerra-que-o-mundo-nao-viu',
    titulo: 'A guerra que o mundo não viu',
    resumo:
      'Existe uma batalha acontecendo agora, invisível aos olhos: na mente, na família e na fé. Entenda a guerra espiritual e como vencê-la todos os dias.',
    versiculo:
      'Pois a nossa luta não é contra seres humanos, mas contra os poderes e autoridades, contra os dominadores deste mundo de trevas, contra as forças espirituais do mal nas regiões celestiais.',
    referencia: 'Efésios 6.12',
    paragrafos: [
      'Nem toda guerra faz barulho. A maior batalha da vida de um cristão não acontece nos jornais nem nas ruas: acontece por dentro — nos pensamentos que desanimam, nas palavras que ferem a família, na fé que esfria sem a gente perceber. É a guerra que o mundo não viu, mas que todo filho de Deus enfrenta.',
      'A Bíblia não esconde essa realidade. O apóstolo Paulo escreveu que a nossa luta não é contra pessoas, mas contra forças espirituais do mal. Isso muda tudo: o seu problema nem sempre é o seu irmão, o seu chefe ou o seu vizinho. Muitas vezes, por trás do conflito visível, existe uma batalha invisível tentando roubar a sua paz, a sua família e o seu propósito.',
      'Mas a boa notícia é que essa guerra já tem um vencedor. Na cruz, Jesus desarmou os poderes das trevas (Colossenses 2.15). Nós não lutamos para conquistar a vitória; lutamos a partir da vitória que Cristo já conquistou. A nossa parte é permanecer firmes, vestidos com a armadura de Deus: o cinturão da verdade, a couraça da justiça, o calçado do evangelho da paz, o escudo da fé, o capacete da salvação e a espada do Espírito, que é a Palavra de Deus (Efésios 6.13-17).',
      'Na prática, vence essa guerra quem ora todos os dias, quem não abandona a Palavra, quem guarda o coração do ressentimento e quem não caminha sozinho. O inimigo procura o soldado isolado; a igreja reunida é um exército de pé.',
      'Se hoje a batalha está pesada na sua mente ou na sua casa, não desista: maior é o que está em você do que o que está no mundo (1 João 4.4). O desafio está lançado. É vencer ou vencer!',
    ],
    livro: true,
  },
  {
    slug: 'por-que-congregar',
    titulo: 'Por que congregar? 5 motivos para não caminhar sozinho',
    resumo:
      'Deus não chamou ninguém para viver a fé sozinho. Cinco motivos bíblicos para fazer parte de uma igreja e caminhar junto com o povo de Deus.',
    versiculo:
      'Não deixemos de reunir-nos como igreja, segundo o costume de alguns, mas procuremos encorajar-nos uns aos outros, ainda mais quando vocês veem que se aproxima o Dia.',
    referencia: 'Hebreus 10.25',
    paragrafos: [
      'Uma brasa sozinha, fora do braseiro, apaga em poucos minutos. Dentro do braseiro, ela continua acesa e ainda ajuda a manter as outras acesas. A vida cristã funciona do mesmo jeito: Deus nos criou para a comunhão. Veja cinco motivos bíblicos para congregar:',
      '1. Porque fomos chamados para ser um corpo. "Vocês, embora muitos, são um só corpo" (1 Coríntios 12.27). Nenhum membro vive separado do corpo — e nenhum cristão floresce separado da igreja.',
      '2. Porque um ajuda o outro a não cair. "Melhor é serem dois do que um... se um cair, o outro ajuda o companheiro a levantar-se" (Eclesiastes 4.9-10). Nos dias fracos, é a fé do irmão que segura a nossa.',
      '3. Porque é na comunhão que Deus ordena a bênção. "Como é bom e agradável quando os irmãos vivem em união!... Ali o Senhor ordena a bênção e a vida para sempre" (Salmo 133.1,3).',
      '4. Porque a igreja primitiva perseverava junta — e crescia. Eles se dedicavam ao ensino, à comunhão, ao partir do pão e às orações, "e o Senhor lhes acrescentava diariamente os que iam sendo salvos" (Atos 2.42,47).',
      '5. Porque Jesus prometeu estar onde dois ou três se reúnem no nome Dele (Mateus 18.20). Congregar é ter um encontro marcado com o próprio Senhor.',
      'Se você está longe da igreja, hoje é o dia de voltar. Procure uma igreja perto de você no nosso diretório, visite um culto e recomece. A sua brasa foi feita para o braseiro.',
    ],
  },
];
