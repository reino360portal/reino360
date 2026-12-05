// ---------- Versículo do Dia ----------
// Um versículo de promessa para cada dia do mês (31 dias). A escolha é
// determinística pelo dia do ano, então todos os visitantes veem o mesmo
// versículo no mesmo dia e ele muda automaticamente a cada dia, sem
// precisar de banco de dados. Textos no estilo da tradução Almeida.

export interface VersiculoDoDia {
  palavra: string;
  texto: string;
  referencia: string;
}

export const VERSICULOS_DO_DIA: VersiculoDoDia[] = [
  {
    palavra: 'Esperança',
    texto:
      'Porque eu bem sei os pensamentos que tenho a vosso respeito, diz o Senhor: pensamentos de paz e não de mal, para vos dar o fim que esperais.',
    referencia: 'Jeremias 29:11',
  },
  {
    palavra: 'Força',
    texto: 'Posso todas as coisas naquele que me fortalece.',
    referencia: 'Filipenses 4:13',
  },
  {
    palavra: 'Provisão',
    texto: 'O Senhor é o meu pastor; nada me faltará.',
    referencia: 'Salmos 23:1',
  },
  {
    palavra: 'Coragem',
    texto:
      'Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus; eu te fortaleço, e te ajudo, e te sustento com a destra da minha justiça.',
    referencia: 'Isaías 41:10',
  },
  {
    palavra: 'Proteção',
    texto:
      'Aquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará. Direi do Senhor: Ele é o meu Deus, o meu refúgio, a minha fortaleza, e nele confiarei.',
    referencia: 'Salmos 91:1-2',
  },
  {
    palavra: 'Propósito',
    texto:
      'E sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus, daqueles que são chamados segundo o seu propósito.',
    referencia: 'Romanos 8:28',
  },
  {
    palavra: 'Ânimo',
    texto:
      'Não to mandei eu? Esforça-te, e tem bom ânimo; não pasmes, nem te espantes; porque o Senhor teu Deus é contigo, por onde quer que andares.',
    referencia: 'Josué 1:9',
  },
  {
    palavra: 'Descanso',
    texto:
      'Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.',
    referencia: 'Mateus 11:28',
  },
  {
    palavra: 'Realização',
    texto:
      'Deleita-te também no Senhor, e te concederá os desejos do teu coração.',
    referencia: 'Salmos 37:4',
  },
  {
    palavra: 'Direção',
    texto:
      'Confia no Senhor de todo o teu coração, e não te estribes no teu próprio entendimento. Reconhece-o em todos os teus caminhos, e ele endireitará as tuas veredas.',
    referencia: 'Provérbios 3:5-6',
  },
  {
    palavra: 'Renovação',
    texto:
      'Mas os que esperam no Senhor renovarão as forças, subirão com asas como águias; correrão, e não se cansarão; caminharão, e não se fatigarão.',
    referencia: 'Isaías 40:31',
  },
  {
    palavra: 'Suprimento',
    texto:
      'O meu Deus, segundo as suas riquezas, suprirá todas as vossas necessidades em glória, por Cristo Jesus.',
    referencia: 'Filipenses 4:19',
  },
  {
    palavra: 'Refúgio',
    texto:
      'Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.',
    referencia: 'Salmos 46:1',
  },
  {
    palavra: 'Paz',
    texto:
      'Deixo-vos a paz, a minha paz vos dou; não vo-la dou como o mundo a dá. Não se turbe o vosso coração, nem se atemorize.',
    referencia: 'João 14:27',
  },
  {
    palavra: 'Resposta',
    texto:
      'Clama a mim, e responder-te-ei, e anunciar-te-ei coisas grandes e firmes que não sabes.',
    referencia: 'Jeremias 33:3',
  },
  {
    palavra: 'Sabedoria',
    texto:
      'E, se algum de vós tem falta de sabedoria, peça-a a Deus, que a todos dá liberalmente, e o não lança em rosto, e ser-lhe-á dada.',
    referencia: 'Tiago 1:5',
  },
  {
    palavra: 'Luz',
    texto:
      'O Senhor é a minha luz e a minha salvação; a quem temerei? O Senhor é a força da minha vida; de quem me recearei?',
    referencia: 'Salmos 27:1',
  },
  {
    palavra: 'Cura',
    texto:
      'Mas ele foi ferido por causa das nossas transgressões, e moído por causa das nossas iniquidades; o castigo que nos traz a paz estava sobre ele, e pelas suas pisaduras fomos sarados.',
    referencia: 'Isaías 53:5',
  },
  {
    palavra: 'Alegria',
    texto:
      'Ora o Deus de esperança vos encha de todo o gozo e paz em crença, para que abundeis em esperança pela virtude do Espírito Santo.',
    referencia: 'Romanos 15:13',
  },
  {
    palavra: 'Livramento',
    texto:
      'Os justos clamam, e o Senhor os ouve, e os livra de todas as suas angústias.',
    referencia: 'Salmos 34:17',
  },
  {
    palavra: 'Prioridade',
    texto:
      'Mas, buscai primeiro o reino de Deus, e a sua justiça, e todas estas coisas vos serão acrescentadas.',
    referencia: 'Mateus 6:33',
  },
  {
    palavra: 'Nova vida',
    texto:
      'Assim que, se alguém está em Cristo, nova criatura é; as coisas velhas já passaram; eis que tudo se fez novo.',
    referencia: '2 Coríntios 5:17',
  },
  {
    palavra: 'Guia',
    texto:
      'Lâmpada para os meus pés é tua palavra, e luz para o meu caminho.',
    referencia: 'Salmos 119:105',
  },
  {
    palavra: 'Fidelidade',
    texto: 'Não te deixarei, nem te desampararei.',
    referencia: 'Hebreus 13:5',
  },
  {
    palavra: 'Sustento',
    texto:
      'Lança o teu cuidado sobre o Senhor, e ele te susterá; não permitirá jamais que o justo seja abalado.',
    referencia: 'Salmos 55:22',
  },
  {
    palavra: 'Abundância',
    texto: 'Eu vim para que tenham vida, e a tenham com abundância.',
    referencia: 'João 10:10',
  },
  {
    palavra: 'Presença',
    texto:
      'Quando passares pelas águas estarei contigo, e quando pelos rios, eles não te submergirão; quando passares pelo fogo, não te queimarás, nem a chama arderá em ti.',
    referencia: 'Isaías 43:2',
  },
  {
    palavra: 'Consolo',
    texto:
      'Porque a sua ira dura só um momento; no seu favor está a vida. O choro pode durar uma noite, mas a alegria vem pela manhã.',
    referencia: 'Salmos 30:5',
  },
  {
    palavra: 'Vitória',
    texto:
      'Esforçai-vos, e animai-vos; não temais, nem vos espanteis diante deles; porque o Senhor teu Deus é contigo; não te deixará, nem te desamparará.',
    referencia: 'Deuteronômio 31:6',
  },
  {
    palavra: 'Guarda',
    texto:
      'O Senhor te guardará de todo o mal; guardará a tua alma. O Senhor guardará a tua entrada e a tua saída, desde agora e para sempre.',
    referencia: 'Salmos 121:7-8',
  },
  {
    palavra: 'Cuidado',
    texto:
      'Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.',
    referencia: '1 Pedro 5:7',
  },
];

// Dia do ano (1 a 366) da data informada, no fuso horário do visitante.
export function diaDoAno(data: Date): number {
  const inicio = new Date(data.getFullYear(), 0, 0);
  const diff = data.getTime() - inicio.getTime();
  return Math.floor(diff / 86_400_000);
}

// O versículo do dia: dia do ano módulo o tamanho da lista. Todos veem
// o mesmo versículo no mesmo dia e ele muda automaticamente a cada dia.
export function getVersiculoDoDia(data: Date = new Date()): VersiculoDoDia {
  const indice = diaDoAno(data) % VERSICULOS_DO_DIA.length;
  return VERSICULOS_DO_DIA[indice];
}
