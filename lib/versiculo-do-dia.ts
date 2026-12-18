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

// ---------- Verse of the Day (English) ----------
// Os MESMOS 31 versículos, na mesma ordem, em tradução fiel estilo
// WEB/KJV, com a referência no formato em inglês. Divisão de conteúdo
// por idioma (pedido do Waldir em 2026-12-18): no modo EN o site
// americano (Kingdom 360) mostra o versículo em inglês; em PT, nada
// muda. A lista PT acima continua sendo a fonte do push diário.
export const VERSICULOS_DO_DIA_EN: VersiculoDoDia[] = [
  {
    palavra: 'Hope',
    texto:
      'For I know the thoughts that I think toward you, says the LORD, thoughts of peace, and not of evil, to give you hope and a future.',
    referencia: 'Jeremiah 29:11',
  },
  {
    palavra: 'Strength',
    texto: 'I can do all things through Christ, who strengthens me.',
    referencia: 'Philippians 4:13',
  },
  {
    palavra: 'Provision',
    texto: 'The LORD is my shepherd; I shall lack nothing.',
    referencia: 'Psalm 23:1',
  },
  {
    palavra: 'Courage',
    texto:
      "Don't be afraid, for I am with you. Don't be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness.",
    referencia: 'Isaiah 41:10',
  },
  {
    palavra: 'Protection',
    texto:
      'He who dwells in the secret place of the Most High will rest in the shadow of the Almighty. I will say of the LORD, "He is my refuge and my fortress; my God, in whom I trust."',
    referencia: 'Psalm 91:1-2',
  },
  {
    palavra: 'Purpose',
    texto:
      'We know that all things work together for good for those who love God, to those who are called according to his purpose.',
    referencia: 'Romans 8:28',
  },
  {
    palavra: 'Encouragement',
    texto:
      "Haven't I commanded you? Be strong and courageous. Don't be afraid. Don't be dismayed, for the LORD your God is with you wherever you go.",
    referencia: 'Joshua 1:9',
  },
  {
    palavra: 'Rest',
    texto:
      'Come to me, all you who labor and are heavily burdened, and I will give you rest.',
    referencia: 'Matthew 11:28',
  },
  {
    palavra: 'Fulfillment',
    texto:
      'Also delight yourself in the LORD, and he will give you the desires of your heart.',
    referencia: 'Psalm 37:4',
  },
  {
    palavra: 'Direction',
    texto:
      "Trust in the LORD with all your heart, and don't lean on your own understanding. In all your ways acknowledge him, and he will make your paths straight.",
    referencia: 'Proverbs 3:5-6',
  },
  {
    palavra: 'Renewal',
    texto:
      'But those who wait for the LORD will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint.',
    referencia: 'Isaiah 40:31',
  },
  {
    palavra: 'Supply',
    texto:
      'My God will supply every need of yours according to his riches in glory in Christ Jesus.',
    referencia: 'Philippians 4:19',
  },
  {
    palavra: 'Refuge',
    texto: 'God is our refuge and strength, a very present help in trouble.',
    referencia: 'Psalm 46:1',
  },
  {
    palavra: 'Peace',
    texto:
      "Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don't let your heart be troubled, neither let it be fearful.",
    referencia: 'John 14:27',
  },
  {
    palavra: 'Answer',
    texto:
      "Call to me, and I will answer you, and will show you great and difficult things, which you don't know.",
    referencia: 'Jeremiah 33:3',
  },
  {
    palavra: 'Wisdom',
    texto:
      'But if any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach; and it will be given to him.',
    referencia: 'James 1:5',
  },
  {
    palavra: 'Light',
    texto:
      'The LORD is my light and my salvation. Whom shall I fear? The LORD is the strength of my life. Of whom shall I be afraid?',
    referencia: 'Psalm 27:1',
  },
  {
    palavra: 'Healing',
    texto:
      'But he was pierced for our transgressions. He was crushed for our iniquities. The punishment that brought our peace was on him; and by his wounds we are healed.',
    referencia: 'Isaiah 53:5',
  },
  {
    palavra: 'Joy',
    texto:
      'Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope, in the power of the Holy Spirit.',
    referencia: 'Romans 15:13',
  },
  {
    palavra: 'Deliverance',
    texto:
      'The righteous cry, and the LORD hears, and delivers them out of all their troubles.',
    referencia: 'Psalm 34:17',
  },
  {
    palavra: 'Priority',
    texto:
      "But seek first God's Kingdom, and his righteousness; and all these things will be given to you as well.",
    referencia: 'Matthew 6:33',
  },
  {
    palavra: 'New life',
    texto:
      'Therefore if anyone is in Christ, he is a new creation. The old things have passed away. Behold, all things have become new.',
    referencia: '2 Corinthians 5:17',
  },
  {
    palavra: 'Guidance',
    texto: 'Your word is a lamp to my feet, and a light for my path.',
    referencia: 'Psalm 119:105',
  },
  {
    palavra: 'Faithfulness',
    texto: 'I will never leave you, nor forsake you.',
    referencia: 'Hebrews 13:5',
  },
  {
    palavra: 'Support',
    texto:
      'Cast your burden on the LORD, and he will sustain you. He will never allow the righteous to be moved.',
    referencia: 'Psalm 55:22',
  },
  {
    palavra: 'Abundance',
    texto: 'I came that they may have life, and may have it abundantly.',
    referencia: 'John 10:10',
  },
  {
    palavra: 'Presence',
    texto:
      'When you pass through the waters, I will be with you; and through the rivers, they will not overflow you. When you walk through the fire, you will not be burned, and flame will not scorch you.',
    referencia: 'Isaiah 43:2',
  },
  {
    palavra: 'Comfort',
    texto:
      'For his anger is but for a moment. His favor is for a lifetime. Weeping may stay for the night, but joy comes in the morning.',
    referencia: 'Psalm 30:5',
  },
  {
    palavra: 'Victory',
    texto:
      "Be strong and courageous. Don't be afraid or scared of them; for the LORD your God himself is who goes with you. He will not fail you nor forsake you.",
    referencia: 'Deuteronomy 31:6',
  },
  {
    palavra: 'Guarding',
    texto:
      'The LORD will keep you from all evil. He will keep your soul. The LORD will keep your going out and your coming in, from this time forth, and forevermore.',
    referencia: 'Psalm 121:7-8',
  },
  {
    palavra: 'Care',
    texto: 'Casting all your worries on him, because he cares for you.',
    referencia: '1 Peter 5:7',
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

// O versículo do dia em inglês: o MESMO versículo do dia (mesmo
// índice), com texto e referência em inglês.
export function getVersiculoDoDiaEn(data: Date = new Date()): VersiculoDoDia {
  const indice = diaDoAno(data) % VERSICULOS_DO_DIA_EN.length;
  return VERSICULOS_DO_DIA_EN[indice];
}
