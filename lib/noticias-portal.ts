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
    id: 'adbh-42-cantata-natal-maravilhas-do-seu-amor-hoje',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Assembleia de Deus de BH reapresenta hoje a 42ª Cantata de Natal “Maravilhas do Seu Amor”',
    summary:
      'O Aleluias Coral e a Orquestra Vida voltam hoje (26), às 19h, ao Templo Central da Assembleia de Deus – Ministério Belo Horizonte para a reapresentação da Cantata de Natal “Maravilhas do Seu Amor”, sob a regência do maestro Ev. Antônio Vicente Soares. A tradição das cantatas da igreja começou em 1985.',
    content:
      'Belo Horizonte tem encontro marcado com a música sacra neste sábado. Às 19h, o Templo Central da Assembleia de Deus – Ministério Belo Horizonte (ADBH), na Rua São Paulo, 1341, no Lourdes, recebe a reapresentação da 42ª Cantata de Natal, “Maravilhas do Seu Amor”, com o Aleluias Coral e a Orquestra Vida, sob a regência do maestro e evangelista Antônio Vicente Soares.\\n\\nA produção mistura música sacra, teatro e coreografia, com coralistas, músicos, atores e uma grande equipe de apoio. A proposta vai além do espetáculo: é conduzir o público a uma experiência de adoração e reflexão sobre o nascimento de Jesus, destacando a esperança, a graça e a redenção anunciadas pelo Evangelho.\\n\\nA tradição é antiga: a primeira cantata da ADBH foi em 1985, e desde então as apresentações de 25 de dezembro, com reapresentação no dia 26, viraram parte da memória de gerações de famílias mineiras. O Aleluias Coral tem raízes em 1932 e caminha para o centenário, assim como a própria ADBH, que celebra 100 anos em 2027. A entrada é aberta a toda a comunidade.',
    source_url: null,
    source_name: 'ADBH',
    published_at: '2026-12-26T11:00:00.000Z',
    created_at: '2026-12-26T11:00:00.000Z',
  },
  {
    id: 'arroio-do-sal-natal-que-nos-une-marcha-para-jesus-hoje',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Arroio do Sal realiza hoje a 1ª Marcha para Jesus no “Natal Que Nos Une”, com show de Josué de Los Santos',
    summary:
      'O litoral gaúcho celebra o Natal em unidade neste sábado (26): a partir das 17h, Arroio do Sal faz a 1ª Marcha para Jesus até a Praça do Mar, seguida de apresentações das igrejas da cidade e do show gospel de Josué de Los Santos, às 21h30, no evento “Natal Que Nos Une”.',
    content:
      'O sábado depois do Natal vai ser de fé nas ruas de Arroio do Sal, no litoral norte do Rio Grande do Sul. O evento “Natal Que Nos Une”, organizado pela Secretaria de Turismo, Esportes, Juventude e Cultura do município, começa às 17h com a 1ª Marcha para Jesus, que segue até a Praça do Mar (Jovino Alves Pereira).\\n\\nNa praça, a noite continua com as igrejas da cidade: recepção das congregações, momento pastoral da Igreja Luterana, teatro e apresentação infantil da Igreja Videira, dança ministerial da Igreja Quadrangular, a Orquestra UMADAS, da Assembleia de Deus, e bandas das igrejas Lagoinha e Videira. O encerramento, às 21h30, é com o show do cantor gospel Josué de Los Santos.\\n\\nPara o secretário de Turismo, Jefferson Kremer, a ideia é dividir com a comunidade o verdadeiro sentido do Natal — união, fé e celebração pelo nascimento de Jesus Cristo. A Marcha para Jesus local conta com recursos de emenda parlamentar do vereador Jhonatan Batista, e a orientação da organização é que as famílias levem suas cadeiras para acompanhar as apresentações.',
    source_url: null,
    source_name: 'Prefeitura de Arroio do Sal',
    published_at: '2026-12-26T11:00:00.000Z',
    created_at: '2026-12-26T11:00:00.000Z',
  },
  {
    id: 'renascer-culto-da-virada-31-dezembro-palavra-profetica-2027',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Renascer em Cristo faz Culto da Virada no dia 31, às 22h, com palavra profética para 2027 e Santa Ceia',
    summary:
      'As igrejas Renascer em Cristo de todo o país recebem 2027 em oração: o Culto da Virada acontece na quinta-feira, 31 de dezembro, a partir das 22h. Na Renascer Arena, em São Paulo, a ministração é do Apóstolo Estevam Hernandes, com louvor do Renascer Praise e da cantora Soraya Moraes.',
    content:
      'A virada do ano, para a Igreja Renascer em Cristo, se faz de joelhos. No dia 31 de dezembro, a partir das 22h, todas as igrejas da denominação realizam o Culto da Virada, em que os fiéis recebem a palavra profética que vai conduzir o ano de 2027. Na sede, a Renascer Arena (Marginal Tietê, 3712, São Paulo), a ministração é do Apóstolo Estevam Hernandes, com o louvor do Renascer Praise e da cantora Soraya Moraes.\\n\\n“Em todas as igrejas, vamos entrar em 2027 de joelhos para permanecermos de pé o ano todo”, afirmou o apóstolo. “Também consagraremos as primeiras horas do ano ao Senhor, pois as primícias pertencem a Ele, e receberemos a palavra profética que nos conduzirá durante os 365 dias.” O momento será selado com a celebração da Santa Ceia do Senhor.\\n\\nA tradição das palavras proféticas anuais da Renascer vem de longe: 2026 foi o “Ano Apostólico de Eliseu”, e a lista histórica, que começa em 1997 com o “Ano Apostólico das Portas Abertas”, ganha um novo capítulo nesta virada. Quem quiser participar pode procurar o endereço da igreja Renascer mais próxima de casa.',
    source_url: null,
    source_name: 'Renascer em Cristo',
    published_at: '2026-12-26T11:00:00.000Z',
    created_at: '2026-12-26T11:00:00.000Z',
  },
  {
    id: 'estevao-primeiro-martir-dia-seguinte-ao-natal',
    church_id: '',
    church_name: 'Reino360',
    title:
      'No dia seguinte ao Natal, a fé lembra Estêvão, o primeiro mártir: “quem perseverar até o fim será salvo”',
    summary:
      'Mal termina a festa do nascimento de Jesus, o calendário cristão recorda, em 26 de dezembro, o testemunho de Estêvão, diácono cheio do Espírito Santo e primeiro mártir da Igreja, narrado nos capítulos 6 e 7 de Atos. A leitura do dia é Mateus 10,17-22, com a promessa de Jesus a quem perseverar.',
    content:
      'O Natal não termina na manjedoura: um dia depois de celebrar o nascimento de Jesus, os cristãos lembram o primeiro a dar a vida por Ele. Estêvão, um dos sete diáconos escolhidos pelos apóstolos, é descrito por Lucas como um homem “cheio de graça e poder”, que fazia prodígios e sinais entre o povo (Atos 6,8). Levado diante do Sinédrio, ele fez a defesa mais longa de Atos — um resumo de toda a história da salvação — e, ao declarar que via o Filho do Homem em pé à direita de Deus, foi apedrejado.\\n\\nAs últimas palavras de Estêvão ecoam as do próprio Jesus na cruz: “Senhor Jesus, acolhe o meu espírito” e “Senhor, não lhes imputes este pecado” (Atos 7,59-60). Ele morreu perdoando os perseguidores — entre os quais estava, guardando as capas das testemunhas, um jovem chamado Saulo, o futuro apóstolo Paulo.\\n\\nA leitura associada ao dia é Mateus 10,17-22, em que Jesus prepara os discípulos para as perseguições e promete que o Espírito do Pai falaria por meio deles, encerrando com a promessa que sustenta a fé dos mártires até hoje: “quem perseverar até o fim, esse será salvo”. Para quem viveu a alegria do Natal, Estêvão recorda que o menino da manjedoura é também o Senhor pelo qual vale a pena permanecer firme.',
    source_url: null,
    source_name: 'Editora Caminho Católico',
    published_at: '2026-12-26T11:00:00.000Z',
    created_at: '2026-12-26T11:00:00.000Z',
  },
  {
    id: 'assembleia-deus-belem-musical-aniversario-de-jesus-hoje',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Assembleia de Deus de Belém encerra hoje o musical de Natal “O Aniversário de Jesus”, com coral e orquestra ao vivo',
    summary:
      'O Templo Central da Assembleia de Deus em Belém recebe hoje, dia de Natal, as últimas apresentações do musical “O Aniversário de Jesus”, às 17h30 e às 19h, com entrada gratuita. O espetáculo reúne o Coral do Templo Central e uma orquestra ao vivo, no bairro Nazaré.',
    content:
      'Belém celebra o Natal com música no Templo Central da Assembleia de Deus. A campanha de Natal 2026 da igreja, com o tema “O Aniversário de Jesus”, tem como ponto alto o tradicional Musical de Natal, apresentado nos dias 24 e 25 de dezembro, em dois horários, às 17h30 e às 19h, na Avenida Governador José Malcher, 1571, no bairro Nazaré.\n\nNo palco, o Coral do Templo Central se apresenta acompanhado por uma orquestra ao vivo. A proposta da campanha é devolver a Jesus o protagonismo do próprio nascimento, a partir da pergunta “o que daremos de presente a Jesus?” — e a resposta que o musical aponta é a devoção, o amor e a adoração. Coralistas e músicos relatam gratidão e expectativa após semanas de ensaios intensos para conduzir o louvor em uma das datas mais significativas do calendário cristão.\n\nA entrada é gratuita, e neste ano o convite é exclusivamente digital: a identidade visual da campanha simula um presente enviado pelo correio, com caixa, laço dourado e a estrela de Belém. Quem quiser receber o convite personalizado e encaminhá-lo a amigos e familiares pelo WhatsApp pode acessar o site oficial da campanha, natal.adbelem.org.br, ou usar o QR Code do evento.',
    source_url: null,
    source_name: 'Irituia Web Rádio',
    published_at: '2026-12-25T11:00:00.000Z',
    created_at: '2026-12-25T11:00:00.000Z',
  },
  {
    id: 'thalles-roberto-mangaratiba-louvor-beira-mar-amanha-26',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Thalles Roberto canta de graça amanhã (26), às 18h, no Louvor à Beira-Mar de Mangaratiba',
    summary:
      'O cantor Thalles Roberto se apresenta neste sábado (26), às 18h, na orla da Praia do Saco, em Mangaratiba (RJ), dentro do projeto Louvor à Beira-Mar, da programação de fim de ano da Prefeitura. O show é gratuito e deve reunir famílias e fiéis de toda a Costa Verde.',
    content:
      'A Costa Verde fluminense vai terminar a semana de Natal em louvor ao ar livre. Neste sábado, dia 26, às 18h, Thalles Roberto canta na orla da Praia do Saco, no Centro de Mangaratiba, no projeto Louvor à Beira-Mar, que integra a programação de fim de ano da Prefeitura. A entrada é gratuita.\n\nVencedor de um Grammy Latino e um dos nomes mais conhecidos da música gospel brasileira, Thalles deve apresentar canções que marcaram sua carreira, com louvores e mensagens de fé. A expectativa da Prefeitura é receber famílias e fiéis de várias cidades da região, em uma época em que Mangaratiba recebe muitos visitantes e chega a dobrar de população.\n\nQuem for ao show deve se preparar para o calor: a previsão para o sábado na cidade é de máxima de 38 °C, com temperatura ainda perto de 31 °C no horário da apresentação, por isso vale levar água, protetor solar e roupas leves. No domingo (27), a mesma praia recebe os Paralamas do Sucesso, às 16h, também de graça, no projeto Fim de Tarde Mangaratiba.',
    source_url: null,
    source_name: 'ABIH-RJ',
    published_at: '2026-12-25T11:00:00.000Z',
    created_at: '2026-12-25T11:00:00.000Z',
  },
  {
    id: 'igreja-da-graca-musicais-cantatas-aracaju-boa-vista-natal',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Musicais e cantatas da Igreja da Graça anunciam o nascimento de Jesus de Aracaju a Boa Vista',
    summary:
      'Congregações da Igreja Internacional da Graça de Deus em todo o Brasil celebram o Natal com musicais, cantatas e teatro. Em Aracaju, cerca de 80 voluntários apresentaram “Ele veio, Ele voltará”; em Boa Vista, a cantata “Jesus, a nossa canção” acontece hoje, às 19h, com mais de 70 voluntários e expectativa de até 1.200 pessoas.',
    content:
      'De Sergipe a Roraima, as igrejas da Graça transformaram o Natal em palco para o Evangelho. Em diferentes regiões do Brasil, membros da Igreja Internacional da Graça de Deus (IIGD) se mobilizaram com musicais, cantatas e apresentações teatrais que envolvem crianças, adolescentes, jovens e adultos, após meses de ensaios, dedicação e oração.\n\nEm Aracaju (SE), cerca de 80 voluntários apresentaram no dia 23 o musical “Ele veio, Ele voltará”, realizado desde 2024 e que a cada edição relaciona uma história bíblica ao nascimento do Salvador — depois de Jó e da rainha Ester, a escolhida deste ano foi a parábola das dez virgens. Teatro, louvor, coreografia e os corais infantil e adulto ensaiaram juntos desde outubro, sob a coordenação de Ana Paula dos Santos Alves, que destacou a cena em que Maria dança e canta sobre a missão que Deus lhe confiou: “É emocionante”, contou.\n\nEm Boa Vista (RR), a cantata “Jesus, a nossa canção” acontece hoje, às 19h, reunindo pela primeira vez representantes das congregações de todo o estado, com mais de 70 voluntários entre coral, dança e teatro. A organizadora e narradora Denize Carvalho Brasil estima um público entre 800 e 1.200 pessoas — a rua será fechada para comportar a plateia — e resume o propósito da noite: orar e apresentar Jesus para impactar vidas e ganhá-las para o Reino.',
    source_url: null,
    source_name: 'Ongrace',
    published_at: '2026-12-25T11:00:00.000Z',
    created_at: '2026-12-25T11:00:00.000Z',
  },
  {
    id: 'licinio-lopes-primeiro-album-gospel-cabo-verde-praia',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Em Cabo Verde, pastor Licínio Lopes lança o primeiro álbum gospel, cantado em crioulo e nos ritmos da terra',
    summary:
      'O pastor e músico Licínio Lopes, da Igreja do Nazareno em Cabo Verde, apresenta no domingo (27), às 19h30, na Assembleia Nacional, na cidade da Praia, o álbum “Nu N’Gaba Nhos Des”, o seu primeiro trabalho gospel. São nove faixas em crioulo de Santiago, que misturam louvor com funaná, batuco, tabanca, zouk e coladeira.',
    content:
      'Um sonho antigo de um pastor cabo-verdiano virou disco. Licínio Lopes, líder da Igreja do Nazareno, Distrito Sul, apresenta ao público no domingo, dia 27, às 19h30, na Assembleia Nacional, na cidade da Praia, o álbum “Nu N’Gaba Nhos Des”, o primeiro trabalho gospel de sua carreira, com nove faixas interpretadas em crioulo de Santiago.\n\nMuitas das canções já eram cantadas em sua congregação, e o incentivo de pessoas próximas levou o pastor a gravá-las para preservar e partilhar o repertório. O álbum valoriza a identidade cultural de Cabo Verde ao combinar a música religiosa com ritmos da terra, como o funaná rápido e lento, o batuco, a tabanca, o zouk e a coladeira. Uma das faixas ganhou duas versões, uma cantada pelo filho do pastor e outra pelo músico Kim Alves, que também produziu a faixa e cedeu o estúdio para as gravações.\n\nO título da obra, explica Licínio, nasce da convicção de que Deus merece ter o nome exaltado pelo que faz pelas pessoas. O álbum será vendido em formato USB, com capa e um historial das músicas, e os bilhetes para a apresentação já estão à venda. A esperança do pastor é simples: que as canções transmitam fé e conforto e aproximem as pessoas de Deus — “se está triste, para ficar contente”, afirmou.',
    source_url: null,
    source_name: 'Voz do Archipelago',
    published_at: '2026-12-25T11:00:00.000Z',
    created_at: '2026-12-25T11:00:00.000Z',
  },
  {
    id: 'igreja-da-graca-especial-natal-jesus-nossa-cancao-hoje-22h',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Igreja da Graça exibe hoje, às 22h, o Especial de Natal “Jesus, nossa canção”, gravado em São Paulo',
    summary:
      'A Igreja Internacional da Graça de Deus exibe nesta véspera de Natal (24), às 22h, o Especial de Natal 2026 “Jesus, nossa canção”. Gravado no dia 15 de dezembro na sede estadual em São Paulo, o musical reúne diferentes gerações para percorrer, à luz dos Salmos, a trajetória de Jesus, do nascimento à promessa da volta.',
    content:
      'Diferentes gerações, uma só razão: Cristo. É com essa proposta que a Igreja Internacional da Graça de Deus (IIGD) apresenta nesta quinta-feira, dia 24, às 22h, o Especial de Natal 2026, com o tema “Jesus, nossa canção”. Gravado em 15 de dezembro na sede estadual da igreja em São Paulo, o espetáculo celebra, à luz dos Salmos bíblicos, a trajetória do Salvador, desde o nascimento até a promessa do seu retorno, e será exibido nas multiplataformas da Igreja da Graça.\n\nA produção mobilizou 842 pessoas. A responsável pelo espetáculo, Sara Martinez, conta que o roteiro nasceu ao encontrar em casa um livro que relacionava Salmos e Provérbios a passagens do Antigo e do Novo Testamento. No palco, as crianças do ministério Crianças que Vencem, de 4 a 10 anos, interpretam “O presente eterno”, de Crys Pereira, ligada ao Salmo 72; o cantor Fernandes Lima, da Graça Music, os pastores Henrique e Douglas e outros 20 homens do ministério Homens que Vencem cantam “Santidade ao Senhor”, em sintonia com o Salmo 24; e o coro da IIGD de Sorocaba apresenta “Ao Cordeiro”, com referências aos Salmos 22, 34 e 69. A Orquestra da Graça volta ao especial com “Diante da Tua glória”, e o coro da terceira idade canta ao lado do Ministério de Libras.\n\nEntre as apresentações, o pastor Jayme de Amorim Campos, líder estadual da IIGD em São Paulo, prega sobre o poder do Nome de Jesus, a santificação e a adoração, e anuncia, a partir do Salmo 57, o tema da igreja para 2027: o Ano da Preparação — “Prepare o seu coração para as grandes coisas que o Senhor fará neste próximo ano”. O especial pode ser acompanhado pela IIGD, Canal UM, Nossa Rádio, RIT e RIT Notícias, pelas redes sociais do pastor Jayme e pelos aplicativos GraçaPlay, Nossa Rádio, RIT Play e Soul TV.',
    source_url: null,
    source_name: 'Ongrace',
    published_at: '2026-12-24T11:00:00.000Z',
    created_at: '2026-12-24T11:00:00.000Z',
  },
  {
    id: 'igrejas-paraguai-argentina-enchentes-41-mil-familias-natal',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Igrejas do Paraguai e da Argentina se mobilizam pelas famílias atingidas pelas enchentes neste Natal',
    summary:
      'As principais entidades evangélicas do Paraguai e da Argentina convocaram as igrejas a orar, doar e servir às famílias atingidas pelas enchentes dos rios Paraguai e Paraná. No Paraguai, já são 26 mortos e 41.919 famílias afetadas; em Formosa, na Argentina, mais de 2.000 famílias foram evacuadas em Clorinda.',
    content:
      'O Natal chega debaixo de água para milhares de famílias paraguaias e argentinas, e as igrejas evangélicas dos dois países entraram em mobilização. As principais entidades evangélicas convocaram as congregações a orar e a ajudar as vítimas das enchentes, segundo informou o Evangélico Digital nesta terça-feira (23). No Paraguai, a associação de igrejas ASIEP e a associação de pastores APEP pediram às suas igrejas que orem, doem e sirvam; na Argentina, a aliança ACIERA acionou o seu Fundo de Emergência Social.\n\nO Paraguai vive uma das piores emergências de chuvas de sua história recente. Segundo os números divulgados, o presidente Pedro Alliana elevou para 26 o total de mortos, e as famílias afetadas já somam 41.919, sendo 12.771 só em Assunção. Na terça-feira, o rio Paraguai chegou a 8,68 metros na capital, a apenas 33 centímetros do recorde de 1983, com previsão de continuar subindo em pleno Natal. Do outro lado da fronteira, a cheia dos rios Paraná e Paraguai obrigou a evacuar mais de 2.000 famílias em Clorinda, na província de Formosa, além de 2.253 pessoas evacuadas no Chaco e 642 afetados em Itatí, em Corrientes.\n\n“O Paraguai, enfim, precisa de nós: orando, dando e servindo; ajudando, abraçando e semeando esperança”, conclui o comunicado conjunto da ASIEP e da APEP. Para os cristãos brasileiros, fica o convite à intercessão: orar pelas famílias que perderam casas e entes queridos e pelas igrejas que, neste Natal, transformam o templo em ponto de abrigo, doação e consolo.',
    source_url: null,
    source_name: 'Evangélico Digital',
    published_at: '2026-12-24T11:00:00.000Z',
    created_at: '2026-12-24T11:00:00.000Z',
  },
  {
    id: 'caixa-presentes-natal-semeou-fe-sobrevivente-genocidio-ruanda',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Uma caixa de presentes de Natal semeou a fé em menino que sobreviveu ao genocídio de Ruanda',
    summary:
      'Alex Nsengimana tinha 6 anos quando viu a avó e o tio serem assassinados no genocídio de 1994, em Ruanda, e achou que sua fé também tinha morrido. Um ano depois, no orfanato, ele recebeu uma caixa de presentes da Operação Criança de Natal — e ali, conta, uma semente do Evangelho foi semeada em sua vida.',
    content:
      'Uma simples caixa de sapatos pode carregar o Evangelho para muito longe. Alex Nsengimana tinha apenas 6 anos quando presenciou os assassinatos da avó e do tio durante o genocídio de 1994, em Ruanda, e pensou que a sua fé em Deus também havia morrido. Um ano depois, vivendo em um orfanato com cerca de 250 crianças, ele recebeu uma caixa com presentes de Natal da Operação Criança de Natal, iniciativa da organização evangélica Samaritan’s Purse, conforme relatou o Diario Cristiano.\n\nDentro da caixa havia material escolar, pentes, bolas e roupas — e o objeto favorito de Alex foi um pente, que ele guardou por três anos. Mas o presente maior veio em seguida: o diretor do orfanato aproveitou a entrega para falar de Jesus Cristo às crianças. “Uma semente do Evangelho foi semeada na minha vida”, recorda Alex, ao contar como aquele gesto simples reabriu espaço para a fé em meio à dor.\n\nAdotado por uma família de Minnesota, nos Estados Unidos, Alex hoje é porta-voz da Samaritan’s Purse e voltou a Ruanda para distribuir caixas no mesmo orfanato onde recebeu a sua. Em 2013, ele visitou na prisão o homem condenado pela morte do tio e lhe ofereceu perdão. Neste Natal, a campanha pretende distribuir 12,8 milhões de caixas em todo o mundo, incluindo, pela primeira vez, a Venezuela — cada uma delas, uma oportunidade de uma criança ouvir falar de Jesus.',
    source_url: null,
    source_name: 'Diario Cristiano',
    published_at: '2026-12-24T11:00:00.000Z',
    created_at: '2026-12-24T11:00:00.000Z',
  },
  {
    id: 'preto-no-branco-sessao-de-natal-seja-bem-vindo',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Preto no Branco celebra o Natal com o álbum “Sessão de Natal” e a inédita “Seja Bem-vindo”',
    summary:
      'O grupo Preto no Branco lançou em 18 de dezembro o projeto “Sessão de Natal”, com cinco faixas em clima intimista nas plataformas digitais e no YouTube. A novidade é a canção inédita “Seja Bem-vindo”, ao lado de clássicos da adoração como “Bondade de Deus” e “Ninguém Explica Deus”.',
    content:
      'O Natal ganhou uma trilha nova na voz do Preto no Branco. No dia 18 de dezembro, o grupo lançou nas plataformas digitais e no YouTube o projeto especial “Preto no Branco – Sessão de Natal”, com cinco faixas de celebração, adoração e gratidão em atmosfera intimista, pensado para acompanhar as famílias na véspera e no dia 25.\n\nA novidade do repertório é “Seja Bem-vindo”, canção inédita assinada por Luã Freitas, Silas Simões e Murilo Schiappadini. Ao redor dela, o grupo revisita músicas marcantes da adoração cristã: o medley “Tributo a Iehovah / Eu Te Agradeço”, com composições de Adhemar de Campos e Weslei Santos; “Bondade de Deus”, em versão em português de Rafael Ortega e Ana Luiza Tristão; “Ninguém Explica Deus”, de Clovis Pinho; e “Gratidão”, de Brandon Lake, Dante Bowe e Benjamin Hastings.\n\nNa mensagem de lançamento, o grupo desejou que o projeto chegue a cada pessoa como um convite à adoração e à gratidão, celebrando Jesus como o maior presente do Natal. É uma boa companhia para a ceia em família: canções conhecidas das igrejas, em arranjos acolhedores, para lembrar que a festa tem um nome — e ele é Jesus.',
    source_url: null,
    source_name: 'WG Shows',
    published_at: '2026-12-24T11:00:00.000Z',
    created_at: '2026-12-24T11:00:00.000Z',
  },
  {
    id: 'gabriel-medina-tetracampeonato-mundial-glorifica-deus',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Gabriel Medina conquista o tetracampeonato mundial de surfe e glorifica a Deus: “Ele é fiel”',
    summary:
      'Gabriel Medina venceu a etapa de Pipeline, no Havaí, no sábado (19), e garantiu seu quarto título mundial de surfe, após as conquistas de 2014, 2018 e 2021. Aos 32 anos, o brasileiro celebrou dando toda a honra a Deus e lembrando que manteve a fé em um ano de altos e baixos.',
    content:
      'O Brasil tem um tetracampeão mundial de surfe. No sábado, dia 19, Gabriel Medina venceu o australiano Ethan Ewing por 12,50 a 10,27 nas quartas de final da etapa de Pipeline, no Havaí, somou os pontos que precisava e assegurou a liderança do ranking da World Surf League (WSL). Aos 32 anos, ele chegou ao quarto título mundial — depois de 2014, 2018 e 2021 — e se tornou o segundo maior campeão da história do circuito masculino.\n\nA primeira reação do campeão foi de gratidão a Deus. “Toda honra e toda a glória sejam dadas a ti, Senhor. Sem mais”, escreveu Medina no Instagram. Ao ge, ele afirmou: “Deus é fiel! Foi um ano em que aprendi muito. O trabalho foi feito e Deus me abençoou no final. O Brasil merece”. O surfista contou que passou por altos e baixos na temporada, mas manteve a fé e acreditou até o fim.\n\nMedina também deu um significado especial à conquista ao lembrar das Olimpíadas de Paris, em 2024, quando as condições do mar o impediram de disputar o ouro. “O mesmo mar que um dia me tirou uma oportunidade, ontem me deu um título mundial. Acreditar, ter fé e nunca desistir. No fim, os planos de Deus sempre prevalecem”, escreveu. A família celebrou junto: o padrasto e treinador Charles Saldanha, o Charlão, agradeceu publicamente a Deus pela temporada, e a irmã, Sophia, declarou que toda honra e glória serão sempre do Senhor Jesus.',
    source_url: null,
    source_name: 'Guiame',
    published_at: '2026-12-23T11:00:00.000Z',
    created_at: '2026-12-23T11:00:00.000Z',
  },
  {
    id: 'ataques-cristaos-plateau-nigeria-igrejas-temem-natal',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Após ataques que mataram cerca de cem cristãos em Plateau, igrejas da Nigéria temem violência no Natal',
    summary:
      'Entre 2 e 5 de dezembro, homens armados atacaram cerca de uma dezena de vilarejos de maioria cristã no estado de Plateau, na Nigéria, deixando entre 98 e 134 mortos, conforme a fonte — o governo não divulgou número oficial. Com sete suspeitos presos, entidades cristãs pedem proteção reforçada às igrejas neste Natal.',
    content:
      'O Natal chega com medo para os cristãos do centro da Nigéria. Entre os dias 2 e 5 de dezembro, homens armados atacaram cerca de uma dezena de comunidades de maioria cristã do povo Berom, na área de Barkin Ladi, no estado de Plateau. Quase três semanas depois, com os mortos enterrados em valas coletivas e milhares de pessoas em acampamentos de deslocados, igrejas nigerianas e organizações cristãs de outros países temem que a violência se repita nas festas.\n\nNão há um número oficial de vítimas, e as contagens variam: a associação de jovens Berom fala em 98 sepultados e 11 desaparecidos; um relatório conjunto de uma comissão ligada à Igreja Católica, da agência nacional de emergências e da Cruz Vermelha Nigeriana aponta 134 mortos, 155 feridos e mais de 1.950 deslocados. Mais de mil casas, igrejas e celeiros foram queimados, e entre os mortos está o pastor Stephen Nuhu, da Igreja de Cristo nas Nações (COCIN). Líderes locais atribuem os ataques a milicianos fulani, enquanto representantes dessa comunidade negam responsabilidade coletiva.\n\nO presidente Bola Tinubu ordenou investigação, reforço de segurança, ajuda emergencial e reconstrução das casas, e a polícia e o serviço de inteligência prenderam sete suspeitos em Plateau e no vizinho estado de Bauchi. Nesta segunda-feira (22), a organização International Christian Concern pediu ao governo que reforce a segurança em igrejas, vilarejos cristãos e acampamentos antes do Natal. “A hora de evitar um massacre de Natal é antes do Natal”, afirmou o presidente da entidade, Shawn Wright. O Departamento de Estado dos Estados Unidos também condenou os ataques e cobrou proteção às comunidades.',
    source_url: null,
    source_name: 'XYZ Notícias',
    published_at: '2026-12-23T11:00:00.000Z',
    created_at: '2026-12-23T11:00:00.000Z',
  },
  {
    id: 'filme-noe-kevin-sorbo-the-flood-estreia-fevereiro-2027',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Filme sobre Noé com Kevin Sorbo, “The Flood”, tem estreia marcada nos cinemas para fevereiro de 2027',
    summary:
      '“The Flood: End of Mankind”, novo filme sobre Noé e o dilúvio estrelado por Kevin Sorbo, chega aos cinemas dos Estados Unidos em 26 de fevereiro de 2027. Dirigido por Timothy A. Chey, o longa retrata os três últimos dias antes das águas e quer apresentar a arca como figura da salvação. Para o Brasil, ainda não há data confirmada.',
    content:
      'A história de Noé vai voltar ao cinema com a proposta de ser fiel ao relato de Gênesis. “The Flood: End of Mankind” (“O Dilúvio: O Fim da Humanidade”, em tradução livre) tem estreia programada para 26 de fevereiro de 2027 nos Estados Unidos, com Kevin Sorbo — conhecido do público cristão por “Deus Não Está Morto” — no papel de Noé. Com 94 minutos, o filme se concentra nos três dias que antecederam o dilúvio, enquanto Noé termina a arca, reúne a família e adverte a população sobre o juízo anunciado por Deus.\n\nO projeto foi escrito e dirigido por Timothy A. Chey, que dedicou mais de uma década ao roteiro e consultou pastores e teólogos durante o desenvolvimento. Segundo o diretor, a motivação foi fazer um filme bíblico que honrasse a Deus em primeiro lugar: “A arca representava a salvação para o mundo, assim como Cristo é a salvação hoje”, afirmou. O roteiro se apoia também em Mateus 24, onde Jesus compara os dias que antecedem a sua vinda aos dias de Noé, e o encerramento destaca o texto de João 3:16. No elenco estão ainda Sam Sorbo, esposa do protagonista, no papel de Miriam, Danny Fehsenfeld, Aaron Groben e Amanda Schoonover.\n\nA estreia americana, inicialmente prevista para outubro de 2026, foi transferida pelas distribuidoras Iconic e Riverrain para o fim de fevereiro de 2027, com previsão de cerca de 1.500 salas e exibições antecipadas para pastores e líderes. A produção aposta que o longa sirva também como ferramenta de evangelização nas salas de cinema. Para o Brasil e outros países da América Latina, ainda não há confirmação oficial de data ou de exibição.',
    source_url: null,
    source_name: 'NT Gospel',
    published_at: '2026-12-23T11:00:00.000Z',
    created_at: '2026-12-23T11:00:00.000Z',
  },
  {
    id: 'marco-telles-encontros-ao-vivo-recife-sermao-musical',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Marco Telles lança “Encontros (Ao Vivo em Recife)”, sermão musical com Paloma Possi e Coletivo Candiero',
    summary:
      'Marco Telles lançou em 10 de dezembro o álbum “Encontros (Ao Vivo em Recife)”, com 11 faixas inéditas, participação de Paloma Possi e do Coletivo Candiero e distribuição da Onimusic. Concebido como um sermão musical, o trabalho nasce de seis encontros narrados nos Evangelhos e mistura forró, MPB e black gospel.',
    content:
      'Depois de dois anos percorrendo o Brasil com a turnê “O Grande Banquete”, Marco Telles abriu um novo capítulo: o álbum “Encontros (Ao Vivo em Recife)”, lançado em 10 de dezembro, com participação de Paloma Possi e do Coletivo Candiero e distribuição da Onimusic. São 11 faixas inéditas, concebidas como um sermão musical construído a partir de seis encontros narrados nos Evangelhos.\n\nAs composições são de Marco Telles e Filipe da Guia, que também divide a produção musical com Pedro Dyllan. Antes do álbum completo, os singles “Filho do José” e “Coração Quebrado” já haviam apresentado o clima do projeto. No dia do lançamento, o sermão musical foi exibido integralmente no YouTube, seguido da chegada do álbum às plataformas de streaming.\n\nMusicalmente, “Encontros” mistura forró, MPB e black gospel em diálogo com o worship contemporâneo, dentro da linguagem que o Coletivo Candiero chama de Marat Sá, e a identidade visual, de Paulo Gabriel Leme, valoriza o trabalho artesanal. O repertório foi apresentado de surpresa aos fãs após o encerramento da turnê anterior, em São Paulo, em um evento que reuniu 2.500 pessoas — o maior público da história do projeto. Um álbum para ouvir com calma, de coração aberto, neste fim de ano.',
    source_url: null,
    source_name: 'WG Shows',
    published_at: '2026-12-23T11:00:00.000Z',
    created_at: '2026-12-23T11:00:00.000Z',
  },
  {
    id: 'ibge-mais-de-um-quarto-evangelicos-ja-foram-catolicos',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Mais de um quarto dos evangélicos já foram católicos, aponta pesquisa do IBGE',
    summary:
      'Mais de 25% dos evangélicos brasileiros em idade reprodutiva eram católicos antes de mudar de religião, segundo a Pesquisa Nacional de Demografia e Saúde (PNDS), divulgada pelo IBGE na sexta-feira (18) com dados de 2023. Entre as mulheres evangélicas, o percentual de ex-católicas é de 27,6%.',
    content:
      'A trajetória religiosa dos brasileiros ganhou novos números. Segundo a Pesquisa Nacional de Demografia e Saúde (PNDS), divulgada pelo IBGE na sexta-feira, dia 18, mais de 25% dos evangélicos em idade reprodutiva eram católicos antes de mudar de religião. Entre as mulheres evangélicas de 15 a 49 anos, 27,6% tinham sido católicas; entre os homens de 15 a 59 anos, o percentual de ex-católicos era de 25,5%.\n\nO levantamento, divulgado pela primeira vez pelo IBGE, considera informações de 2023. Nele, os evangélicos representavam 33% das mulheres de 15 a 49 anos e 28% dos homens de 15 a 59 anos, atrás apenas dos católicos, com 44,5% e 47,4%, respectivamente. A gerente da pesquisa, Maria Lucia Vieira, observou que o catolicismo continua sendo a religião com maior número de adeptos no país, mas já representa menos da metade da população nas faixas etárias pesquisadas.\n\nA pesquisa também identificou outros movimentos: parte dos evangélicos não seguia nenhuma religião anteriormente — 9,6% das mulheres e 11,7% dos homens — e, entre as pessoas que se declararam sem religião, 31,4% das mulheres e 24,7% dos homens eram ex-evangélicos. O IBGE investigou as categorias católica, evangélica, umbanda ou candomblé, espírita kardecista e outras, sem detalhar as diferentes denominações evangélicas.',
    source_url: null,
    source_name: 'Exibir Gospel',
    published_at: '2026-12-22T11:00:00.000Z',
    created_at: '2026-12-22T11:00:00.000Z',
  },
  {
    id: 'rio-palco-gospel-reveillon-maria-marcal-samuel-eleoterio-claudio-duarte',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Rio terá palco gospel no Réveillon com Maria Marçal, Samuel Eleotério e mensagem do pastor Cláudio Duarte',
    summary:
      'Maria Marçal, Samuel Eleotério, Alex Lúcio e o grupo Marcados Pagode Gospel estão confirmados no Palco Leme, na divisa entre Copacabana e o Leme, para o Réveillon do Rio. As apresentações gratuitas acontecem na noite de 31 de dezembro, com mensagem do pastor Cláudio Duarte.',
    content:
      'Pelo terceiro ano consecutivo, a música gospel fará parte da programação oficial da virada de ano no Rio de Janeiro. A Prefeitura confirmou Maria Marçal, Samuel Eleotério, Alex Lúcio e o grupo Marcados Pagode Gospel no Palco Leme, na altura da Avenida Princesa Isabel, na divisa entre Copacabana e o Leme. As apresentações serão gratuitas, na noite de 31 de dezembro, e a expectativa é reunir mais de 100 mil pessoas no local.\n\nNos intervalos, toca o DJ Marcelo Araújo, e o pastor Cláudio Duarte levará uma mensagem ao público. Juntos, os artistas anunciados somam mais de 10 milhões de seguidores no Instagram e ultrapassam 5 milhões de ouvintes mensais no Spotify. A programação reúne estilos diferentes da música gospel e busca receber famílias, jovens e pessoas de diversas denominações cristãs; os horários individuais das apresentações ainda serão divulgados.\n\nO prefeito Eduardo Cavaliere apresentou os detalhes da festa no dia 7 de dezembro e explicou que o palco gospel foi criado para ampliar as opções de moradores e turistas na celebração. No total, a Riotur prevê mais de 70 atrações em 13 palcos pela cidade, com estimativa de cerca de 5 milhões de pessoas nas celebrações e aproximadamente 2,5 milhões só em Copacabana.',
    source_url: null,
    source_name: 'NT Gospel',
    published_at: '2026-12-22T11:00:00.000Z',
    created_at: '2026-12-22T11:00:00.000Z',
  },
  {
    id: 'assembleia-deus-bh-42-cantata-de-natal-maravilhas-do-seu-amor',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Assembleia de Deus de Belo Horizonte apresenta a 42ª Cantata de Natal nos dias 25 e 26',
    summary:
      'O Aleluias Coral e a Orquestra Vida apresentam a Cantata de Natal “Maravilhas do Seu Amor” nos dias 25 e 26 de dezembro, às 19h, no Templo Central da Assembleia de Deus – Ministério Belo Horizonte. A tradição das cantatas da igreja começou em 1985.',
    content:
      'Uma tradição que atravessa gerações chega à 42ª edição em Belo Horizonte. Nos dias 25 e 26 de dezembro, às 19h, o Aleluias Coral e a Orquestra Vida apresentam, no Templo Central da Assembleia de Deus – Ministério Belo Horizonte (ADBH), a Cantata de Natal “Maravilhas do Seu Amor”, sob a regência do maestro evangelista Antônio Vicente Soares. O templo fica na Rua São Paulo, 1341, no bairro Lourdes.\n\nUnindo música sacra, interpretação teatral e coreografias, a apresentação reúne coralistas, músicos e atores em uma produção dedicada a celebrar o nascimento de Jesus Cristo e a proclamar o amor de Deus. Mais do que um espetáculo musical, a cantata propõe ao público uma experiência de adoração e reflexão sobre o verdadeiro significado do Natal, com destaque para a esperança, a graça e a redenção anunciadas pelo Evangelho.\n\nA história das cantatas natalinas da ADBH começou em 1985, com “Glória seja a Ti cantada”, e desde então as apresentações de 25 de dezembro, com reapresentação no dia 26, entraram para a memória afetiva de inúmeras famílias. O Aleluias Coral tem origens em 1932 e se aproxima dos 94 anos de história, enquanto a Orquestra Vida, fundada em 1992, acompanha o coral nas programações da igreja. A edição deste ano ganha significado especial às vésperas do centenário da ADBH, que será celebrado em 2027.',
    source_url: null,
    source_name: 'Assembleia de Deus BH',
    published_at: '2026-12-22T11:00:00.000Z',
    created_at: '2026-12-22T11:00:00.000Z',
  },
  {
    id: 'peticao-1-milhao-assinaturas-onu-perseguicao-cristaos-africa',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Petição com mais de 1 milhão de assinaturas é entregue à ONU pelo fim da perseguição a cristãos na África',
    summary:
      'Uma petição com 1,04 milhão de assinaturas foi entregue às Nações Unidas, em Nova York, pedindo o fim da perseguição religiosa contra cristãos na África Subsaariana. O documento é resultado da campanha “Arise África”, da Portas Abertas, iniciada em 2023.',
    content:
      'Líderes cristãos levaram à ONU um apelo assinado por mais de 1 milhão de pessoas. A petição pelo fim da perseguição religiosa contra cristãos na África Subsaariana foi entregue pessoalmente, em Nova York, pelos líderes da Portas Abertas dos Estados Unidos e do Reino Unido e da Aliança Evangélica Mundial. O documento é resultado da campanha “Arise África”, que desde 2023 reuniu 1,04 milhão de assinaturas.\n\nO texto apela aos líderes mundiais para que intensifiquem a proteção às comunidades cristãs vulneráveis, levem os responsáveis pelos ataques à Justiça e ajudem os sobreviventes a reconstruírem suas vidas. Segundo Ryan Brown, presidente da Portas Abertas nos EUA, a campanha surgiu após pastores africanos pedirem ajuda à organização porque se sentiam sozinhos em meio à onda de perseguição. Na reunião, três cristãos africanos relataram suas experiências, entre eles o reverendo James Akinyele, da Nigéria, que sobreviveu a vários ataques a igrejas e pediu que a Igreja no mundo continue falando e orando pela África.\n\nA África Subsaariana concentra hoje 14 países da Lista Mundial da Perseguição 2026 da Portas Abertas, e Sudão, Nigéria e Mali atingiram a pontuação máxima possível em violência. Entre outubro de 2024 e setembro de 2025, 4.849 cristãos foram mortos por causa da fé no mundo — cerca de 4.500 deles, 93%, na África Subsaariana, sendo 3.490 somente na Nigéria, o país mais letal para cristãos.',
    source_url: null,
    source_name: 'Guiame',
    published_at: '2026-12-22T11:00:00.000Z',
    created_at: '2026-12-22T11:00:00.000Z',
  },
  {
    id: 'cardeal-pizzaballa-missa-natal-gaza-sagrada-familia',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Cardeal Pizzaballa celebra a Missa de Natal em Gaza e crianças recebem Primeira Comunhão e Crisma',
    summary:
      'O patriarca latino de Jerusalém, cardeal Pierbattista Pizzaballa, celebrou neste domingo (20) a Missa de Natal na paróquia da Sagrada Família, em Gaza, encerrando uma visita pastoral de quatro dias. Na celebração, crianças da comunidade receberam a Primeira Comunhão e a Crisma.',
    content:
      'A pequena comunidade cristã de Gaza viveu um domingo de festa em meio à guerra. No dia 20 de dezembro, o cardeal Pierbattista Pizzaballa, patriarca latino de Jerusalém, celebrou a Missa de Natal na igreja da Sagrada Família e administrou a Primeira Comunhão e a Crisma a crianças da paróquia. A celebração encerrou a visita pastoral iniciada na quinta-feira, dia 17, mantendo o costume do patriarca de estar com os fiéis de Gaza nos dias que antecedem o Natal.\n\nDurante a visita, acompanhado da irmã Mary Joseph, superiora geral das Missionárias da Caridade, e de uma delegação de religiosas, Pizzaballa se encontrou com sacerdotes, famílias, idosos e comunidades cristãs locais. Ele esteve entre as famílias deslocadas no campo de Sind, onde as chuvas recentes alagaram barracas, visitou a igreja de São Porfírio e o hospital Al-Ahli Arab e, no sábado (19), conversou com jovens na Universidade Al-Azhar, onde ouviu de uma estudante que a esperança a ajudou a enfrentar as dificuldades.\n\nNa homilia, o cardeal retomou esse testemunho e apresentou Jesus Cristo como fundamento da esperança cristã, relacionando o relato de Lucas sobre o nascimento de Jesus — quando Maria e José não encontraram acolhida em Belém — ao sofrimento das famílias que hoje precisam de abrigo. Para as crianças que receberam os sacramentos e para suas famílias, a celebração foi sinal de que a vida de fé continua, mesmo cercada de incertezas.',
    source_url: null,
    source_name: 'Católico Explorador',
    published_at: '2026-12-21T11:00:00.000Z',
    created_at: '2026-12-21T11:00:00.000Z',
  },
  {
    id: 'jardim-ceara-dia-do-evangelico-chagas-sobrinho-carvalho-junior',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Jardim, no Ceará, celebra o Dia do Evangélico com Chagas Sobrinho e pregação do pastor Carvalho Júnior',
    summary:
      'A cidade de Jardim (CE) realizou neste sábado (20), a partir das 19h, a programação oficial do Dia do Evangélico, na Quadra Poliesportiva Dé Couto. A ministração da Palavra foi do pastor Carvalho Júnior e o louvor, do cantor Chagas Sobrinho e banda, em encontro aberto ao público.',
    content:
      'O município de Jardim, no Ceará, celebrou neste sábado, dia 20, o Dia do Evangélico com uma noite de comunhão aberta ao público. A programação começou às 19h na Quadra Poliesportiva Dé Couto e reuniu fiéis, lideranças religiosas e famílias de diversas denominações cristãs da cidade e da região.\n\nA ministração da Palavra foi conduzida pelo pastor Carvalho Júnior, teólogo, escritor e conferencista conhecido nacionalmente por pregações voltadas ao ensino bíblico e ao fortalecimento da fé. No momento musical, quem cantou foi o potiguar Chagas Sobrinho, acompanhado de sua banda — um dos nomes tradicionais da música pentecostal e do louvor congregacional no Nordeste, autor de canções cantadas em igrejas de todo o Brasil.\n\nO evento foi realizado pela Prefeitura, por meio da Secretaria de Cultura, Turismo e Esporte, em parceria com o Conselho de Pastores de Jardim e a Associação Cristã Evangélica. O Dia do Evangélico faz parte do calendário oficial de eventos culturais e religiosos do município, como espaço de valorização da liberdade religiosa e do trabalho social que as igrejas desenvolvem na comunidade.',
    source_url: null,
    source_name: 'Prefeitura de Jardim',
    published_at: '2026-12-21T11:00:00.000Z',
    created_at: '2026-12-21T11:00:00.000Z',
  },
  {
    id: 'milena-ate-o-fim-completa-ep-exaltado',
    church_id: '',
    church_name: 'Reino360',
    title: 'Milena lança “Até o Fim” e completa o EP “Exaltado”',
    summary:
      'A cantora Milena lançou a canção “Até o Fim”, última faixa do EP “Exaltado”, que chegou completo às plataformas digitais no dia 11 de dezembro. A música, composta por Cassio Petronilo, fala de perseverança e de confiança na presença de Deus diante das dificuldades.',
    content:
      'O EP “Exaltado” está completo. A cantora Milena lançou “Até o Fim”, disponibilizada pela DMG como música de trabalho e última faixa do projeto, no dia 11 de dezembro, mesma data em que o EP inteiro chegou às plataformas digitais e o videoclipe oficial da canção foi apresentado. Para Milena, a chegada da última música não encerra um ciclo: marca o início de um novo tempo em seu ministério.\n\nCom cinco minutos e dezesseis segundos, “Até o Fim” trata da segurança encontrada em Cristo para seguir a caminhada cristã: Deus é apresentado como rocha inabalável, fortaleza e refúgio seguro. Em um dos trechos, a cantora declara: “Não vou desistir, eu seguirei, pois estás comigo pra sempre. Nunca me deixas só” — uma escolha de manter a fé e continuar louvando, independentemente das tribulações do caminho.\n\nO EP reúne cinco canções de adoração: “Deus Pode Fazer”, a faixa-título “Exaltado”, com participação de Isaias Saad, “Perto Estás”, cantada ao lado do esposo, o pastor e cantor Netto, “Não Mais Eu” e “Até o Fim”. Milena e Netto lideram desde 2022 o projeto Somos O Canto das Igrejas (OCDI), e 2026 foi também o ano do nascimento da primeira filha do casal, Bella, em 10 de agosto.',
    source_url: null,
    source_name: 'NT Gospel',
    published_at: '2026-12-21T11:00:00.000Z',
    created_at: '2026-12-21T11:00:00.000Z',
  },
  {
    id: 'leao-xiv-martirio-lunkenbein-simao-bororo-beatificacao',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Leão XIV reconhece o martírio de padre Lunkenbein e de Simão Bororo, mortos há 50 anos em Mato Grosso',
    summary:
      'O papa Leão XIV reconheceu na sexta-feira (19) o martírio do missionário salesiano alemão Rodolfo Lunkenbein e do leigo indígena brasileiro Simão Bororo, assassinados em 1976 na missão salesiana de Meruri (MT). O reconhecimento abre caminho para a beatificação dos dois, sem necessidade de milagre.',
    content:
      'Cinquenta anos depois, a Igreja reconheceu oficialmente o martírio de dois homens mortos por defender a fé e o povo Bororo. Na sexta-feira, dia 19, o papa Leão XIV autorizou o Dicastério para as Causas dos Santos a promulgar o decreto que reconhece o martírio do padre salesiano Rodolfo Lunkenbein e do leigo Simão Bororo, assassinados por ódio à fé em 15 de julho de 1976, na missão salesiana de Meruri, em Mato Grosso, em meio às tensões pela demarcação das terras indígenas.\n\nLunkenbein nasceu em 1939, em Döringstadt, na Alemanha, chegou ao Brasil em 1958 e dedicou a vida à missão junto ao povo Bororo, trabalhando na educação de crianças e jovens e chegando a conselheiro do Conselho Indigenista Missionário (Cimi). Simão Bororo, nascido em Meruri em 1937, era pedreiro e colaborador da missão, conhecido pela oração e pelo serviço ao próximo: durante o ataque à missão, tentou defender o padre Rodolfo, foi mortalmente ferido e, segundo os depoimentos da causa, perdoou os agressores antes de morrer.\n\nA causa de beatificação, promovida pela Congregação Salesiana, teve investigação diocesana na Diocese de Barra do Garças entre 2018 e 2020, parecer favorável dos consultores teólogos em novembro de 2025 e aprovação da sessão de cardeais e bispos em 1º de dezembro de 2026. Como se trata de mártires, não é necessário o reconhecimento de um milagre para a beatificação. A data e o local da celebração serão anunciados posteriormente.',
    source_url: null,
    source_name: 'ACI Digital',
    published_at: '2026-12-21T11:00:00.000Z',
    created_at: '2026-12-21T11:00:00.000Z',
  },
  {
    id: 'fernandinho-show-gratuito-mandaguari-natal-amor-e-paz',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Fernandinho canta de graça hoje em Mandaguari, na penúltima noite do Natal de Amor e Paz',
    summary:
      'O cantor Fernandinho se apresenta às 21h deste domingo (20), na Praça Independência, em Mandaguari, no norte do Paraná. O show gospel é gratuito e ocupa a penúltima noite do Natal de Amor e Paz da cidade.',
    content:
      'Mandaguari, no norte do Paraná, recebe neste domingo, dia 20, uma noite de louvor ao ar livre. O cantor Fernandinho se apresenta às 21h na Praça Independência, com entrada gratuita, na penúltima noite do Natal de Amor e Paz, a festa natalina do município.\n\nA programação do Natal de Amor e Paz começou no dia 14 e passou por diferentes endereços da cidade: a Praça Tiradentes recebeu brinquedos e atividades infantis, e a cantata ocupou as janelas do Paço Municipal. Para os shows nacionais, o endereço indicado pela Prefeitura é a Praça Independência.\n\nA festa termina na segunda-feira, dia 21, no mesmo local, com a dupla sertaneja Bruno & Barretto, prevista para as 22h30, também com entrada aberta ao público. Para quem é da região, a dica é chegar cedo à praça para acompanhar o show de um dos nomes mais conhecidos da música gospel brasileira.',
    source_url: null,
    source_name: 'Live Hoje',
    published_at: '2026-12-20T11:00:00.000Z',
    created_at: '2026-12-20T11:00:00.000Z',
  },
  {
    id: 'maranata-2-mil-jovens-carapina-evangelho-sem-fronteiras',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Mais de 2 mil jovens da Maranata se reúnem em Carapina na última convocação do ano',
    summary:
      'A última reunião do ano do Evangelho sem Fronteiras reuniu mais de 2 mil jovens da Grande Vitória no Anfiteatro de Carapina, em Serra (ES), na noite de 17 de dezembro, com testemunhos do trabalho de 2026 e a presença de pastores do Paquistão e da Tanzânia.',
    content:
      'Mais de dois mil jovens da Grande Vitória atenderam à convocação para a última reunião do ano do Evangelho sem Fronteiras, na noite de 17 de dezembro, no Anfiteatro de Carapina, em Serra, no Espírito Santo. O encontro reuniu a juventude da Igreja Cristã Maranata para encerrar o ano de trabalho evangelístico do grupo.\n\nDurante o culto, foram compartilhadas experiências vividas pelos jovens ao longo de 2026. O pastor Jerônimo Silva contou, entre outros testemunhos, o de uma mulher grávida que estava afastada de Deus, foi abordada pela ação social dos jovens em um sábado de manhã e, na mesma noite, voltou à igreja e se reconciliou com o Senhor, permanecendo nos cultos seguintes.\n\nTambém participaram pastores do exterior que visitam a igreja no Brasil pela Missão Internacional: Javed Maseh, do Paquistão, e Webster Amon Kapaliswa, da Tanzânia. O pastor paquistanês testemunhou que aprendeu a ler com a Bíblia após uma experiência com Deus, e o pastor tanzaniano encorajou os jovens a não pararem, lembrando a promessa de Joel 2.28-32 sobre o derramamento do Espírito.',
    source_url: null,
    source_name: 'Notícia ES',
    published_at: '2026-12-20T11:00:00.000Z',
    created_at: '2026-12-20T11:00:00.000Z',
  },
  {
    id: 'rede-gospel-na-biblia-com-a-bispa-fe-estreia-natal',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Rede Gospel estreia no Natal especial infantil “Na Bíblia com a Bispa Fê”',
    summary:
      'A Rede Gospel estreia no dia 25 de dezembro, às 8h, o especial “Renascer Kids – Na Bíblia com a Bispa Fê”. Ao lado de Noah e Ben, a bispa leva as crianças a uma viagem pelo universo bíblico, começando pela história do nascimento de Jesus.',
    content:
      'O Natal da Rede Gospel terá um presente especial para as crianças. No dia 25 de dezembro, às 8h da manhã, a emissora estreia o especial “Renascer Kids – Na Bíblia com a Bispa Fê”, em que a bispa, ao lado de Noah e Ben, convida os pequenos a embarcar em uma viagem pelo universo bíblico. Na estreia, o programa apresenta a história do nascimento de Jesus, resgatando o verdadeiro significado do Natal.\n\nA inspiração do projeto é o ensinamento de Provérbios 22:6 — “Ensina a criança no caminho em que deve andar, e, ainda quando for velho, não se desviará dele”. Bispa Fê, diretora executiva da Rede Gospel e apresentadora do programa Bispa Fê em Família, preparou a programação infantil pensando no próximo ano, levando para as telas uma prática que já aplica em casa: ensinar a Palavra de Deus de maneira lúdica, acessível e na linguagem que as crianças entendem.\n\nBispa Fê é fundadora do projeto +QV (Mais que Vencedoras), que já impactou mais de 100 mil mulheres, e autora de livros como Mais que Vencedoras e O Poder do Tempo. A estreia no dia de Natal abre a temporada de conteúdo bíblico infantil da emissora para 2027.',
    source_url: null,
    source_name: 'iGospel',
    published_at: '2026-12-20T11:00:00.000Z',
    created_at: '2026-12-20T11:00:00.000Z',
  },
  {
    id: 'missao-burkina-faso-jovens-aldeias-atacadas-aceitam-cristo',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Missão acolhe jovens de aldeias atacadas em Burkina Faso e relata que todas aceitaram a Cristo',
    summary:
      'Em meio a ataques de grupos extremistas em Burkina Faso, jovens que não poderão voltar para casa neste Natal encontraram abrigo no internato cristão Vila das Oportunidades, mantido pela Christian World Outreach. Segundo a missão, 100% das alunas aceitaram a Cristo e hoje evangelizam as colegas.',
    content:
      'A violência em Burkina Faso, na África Ocidental, tem impedido jovens cristãs de voltar para suas famílias neste Natal. Muitas vivem em regiões afetadas por conflitos armados, onde igrejas foram incendiadas e pastores e anciãos mortos, deixando famílias desabrigadas, segundo relatos da missão Christian World Outreach (CWO).\n\nEm meio aos ataques, elas encontraram abrigo na Vila das Oportunidades (Village of Opportunity), internato profissionalizante mantido pela CWO. Lá, as jovens recebem formação em áreas como costura, cosmetologia e culinária, além de apoio emocional diante dos traumas que viveram. Muitas vêm de famílias muçulmanas ou animistas e conheceram Jesus na escola: segundo o presidente da missão, Greg Yoder, a liderança local relata que 100% das jovens aceitaram a Cristo, e muitas hoje compartilham o Evangelho com as novas alunas que chegam.\n\nNeste fim de ano, a instituição se prepara para acolher as estudantes que precisarão passar o Natal no internato, longe de casa, o que aumenta os custos de alimentação e hospedagem. A missão pede orações para que a fé ajude as jovens a enfrentar as incertezas do futuro. Segundo dados da ONU citados na reportagem, cerca de 4,5 milhões de pessoas em Burkina Faso precisarão de assistência humanitária em 2026.',
    source_url: null,
    source_name: 'Guiame',
    published_at: '2026-12-20T11:00:00.000Z',
    created_at: '2026-12-20T11:00:00.000Z',
  },
  {
    id: 'eli-soares-meu-salvador-kesia-clipe-de-natal-com-filhos',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Eli Soares lança “Meu Salvador” com Késia e reúne os filhos em clipe de Natal',
    summary:
      'O cantor Eli Soares lançou nesta semana a canção “Meu Salvador”, em parceria com Késia, como presente de Natal aos fãs. O clipe tem um toque especial: os filhos do cantor participam da gravação, em um registro de família e adoração.',
    content:
      'O Natal ganhou trilha nova na voz de Eli Soares. O cantor lançou a canção “Meu Salvador”, em parceria com a cantora Késia, como um presente de fim de ano para o público que acompanha o seu ministério.\n\nO clipe chama atenção pelo clima familiar: os filhos de Eli Soares participam do vídeo, em cenas que misturam a celebração do nascimento de Jesus com a vida real de uma família cristã. A proposta é lembrar, de forma simples e afetuosa, o motivo da festa: o Salvador que nasceu.\n\nEli Soares é um dos nomes mais queridos da música gospel brasileira, conhecido por canções de adoração que fazem parte do repertório de igrejas em todo o país. O lançamento já está disponível nas plataformas digitais.',
    source_url: null,
    source_name: 'NT Gospel',
    published_at: '2026-12-19T11:00:00.000Z',
    created_at: '2026-12-19T11:00:00.000Z',
  },
  {
    id: 'paquistao-absolve-cristao-ishtiaq-saleem-falsa-blasfemia',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Paquistão absolve cristão após quatro anos preso por falsa acusação de blasfêmia',
    summary:
      'Um tribunal de Islamabad absolveu o cristão Ishtiaq Saleem, que passou quatro anos preso acusado de blasfêmia por uma publicação em rede social. A Justiça reconheceu que não havia provas contra ele.',
    content:
      'Depois de quatro anos atrás das grades, o cristão paquistanês Ishtiaq Saleem foi absolvido pela Justiça do seu país. Um tribunal de Islamabad decidiu, no dia 17, que não existiam provas que sustentassem a acusação de blasfêmia feita contra ele por causa de uma publicação em rede social.\n\nSaleem havia sido preso em meio a um dos temas mais sensíveis do Paquistão: as leis de blasfêmia, frequentemente usadas em disputas pessoais e que atingem de forma desproporcional as minorias religiosas, entre elas os cristãos, que são cerca de 1,3% da população do país.\n\nOrganizações de defesa da liberdade religiosa acompanham casos como o de Saleem há anos e pedem o fim do uso abusivo dessas leis. A absolvição foi recebida como vitória pela comunidade cristã local, que segue pedindo oração e proteção para os fiéis que vivem sob pressão no país.',
    source_url: null,
    source_name: 'Christian Post',
    published_at: '2026-12-19T11:00:00.000Z',
    created_at: '2026-12-19T11:00:00.000Z',
  },
  {
    id: 'dante-gebel-30-anos-superclasico-de-la-juventud-velez',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Dante Gebel volta ao estádio Vélez para celebrar 30 anos do Superclásico de la Juventud',
    summary:
      'O evangelista argentino Dante Gebel anunciou o retorno ao estádio José Amalfitani, do Vélez Sarsfield, em Buenos Aires, para celebrar os 30 anos do Superclásico de la Juventud, evento que marcou gerações de jovens cristãos na América Latina.',
    content:
      'Um dos eventos evangelísticos mais lembrados da América Latina vai voltar ao seu palco histórico. O evangelista Dante Gebel anunciou uma edição especial do Superclásico de la Juventud no estádio José Amalfitani, do Vélez Sarsfield, em Buenos Aires, para celebrar os 30 anos do encontro.\n\nO Superclásico nasceu nos anos 1990 e ficou conhecido por lotar estádios com jovens de toda a Argentina e de países vizinhos, em noites de música, teatro e pregação que marcaram uma geração inteira de evangélicos latino-americanos.\n\nGebel, que hoje lidera a River Church na Califórnia, nos Estados Unidos, construiu sua trajetória a partir desses encontros de massa. A edição comemorativa promete reunir antigos participantes e uma nova geração para reviver a história do evento.',
    source_url: null,
    source_name: 'La Corriente',
    published_at: '2026-12-19T11:00:00.000Z',
    created_at: '2026-12-19T11:00:00.000Z',
  },
  {
    id: 'celebra-niteroi-gospel-praia-de-icarai-rose-nascimento-morada-theo-rubia',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Celebra Niterói leva o gospel à Praia de Icaraí no dia 30 com Rose Nascimento, Morada e Theo Rubia',
    summary:
      'Niterói (RJ) fecha o ano com uma grande noite gospel: o Celebra Niterói acontece no dia 30 de dezembro, na Praia de Icaraí, com shows de Rose Nascimento, da banda Morada e de Theo Rubia, em evento gratuito promovido pela Prefeitura.',
    content:
      'A Praia de Icaraí, em Niterói, vai terminar o ano em adoração. No dia 30 de dezembro, o Celebra Niterói reúne três gerações da música gospel em um só palco: a veterana Rose Nascimento, a banda Morada e o cantor Theo Rubia, em evento gratuito promovido pela Prefeitura.\n\nRose Nascimento é uma das vozes mais tradicionais do gospel pentecostal brasileiro. A Morada, conhecida por canções como “És Tudo pra Mim”, arrasta multidões de jovens por onde passa, e Theo Rubia vem se firmando como um dos nomes em ascensão da nova geração.\n\nA proposta do evento é celebrar a virada do ano em família, com música e mensagem de fé em um dos cartões-postais da cidade. A organização recomenda chegar cedo para garantir um bom lugar na areia de Icaraí.',
    source_url: null,
    source_name: 'Prefeitura de Niterói',
    published_at: '2026-12-19T11:00:00.000Z',
    created_at: '2026-12-19T11:00:00.000Z',
  },
  {
    id: 'governo-veta-pl-biblia-juristas-cristaos-alertaram',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Governo veta projeto que proibia alterações na Bíblia após alerta de juristas cristãos e teólogos',
    summary:
      'O vice-presidente Geraldo Alckmin, no exercício da Presidência, vetou integralmente o PL 4.606/2019, que proibia alterações nos textos da Bíblia. A decisão, publicada no Diário Oficial de quarta-feira (16), veio após entidades de juristas evangélicos e teólogos alertarem para o risco de o Estado interferir em questões de fé.',
    content:
      'O chamado PL da Bíblia não virou lei. O vice-presidente Geraldo Alckmin, no exercício da Presidência da República, vetou integralmente o Projeto de Lei 4.606/2019, que proibia alterações, adaptações e edições nos textos da Bíblia Sagrada. O veto foi publicado no Diário Oficial da União na quarta-feira, dia 16, com a justificativa de inconstitucionalidade e contrariedade ao interesse público.\n\nDe autoria do deputado Pastor Sargento Isidório (Avante-BA), o projeto havia sido aprovado pelo Senado em 2 de dezembro. Antes do veto, a Associação Nacional de Juristas Evangélicos (Anajure) e o Instituto Brasileiro de Direito e Religião (IBDR) recomendaram a rejeição integral, por entenderem que a proposta poderia comprometer a autonomia das igrejas e o trabalho de tradução das Escrituras. O teólogo Gutierres Fernandes Siqueira resumiu a posição: cabe à Igreja, e não ao Estado, preservar o texto bíblico.\n\nNa mensagem ao Congresso, o governo afirmou que vedar de forma ampla alterações nos textos enseja indevida interferência estatal em questões religiosas, em prejuízo da liberdade e da diversidade religiosa. O veto, registrado como VET 63/2026, ainda será apreciado em sessão conjunta: para derrubá-lo, serão necessários pelo menos 257 votos de deputados e 41 de senadores, e ainda não há data definida para a votação.',
    source_url: null,
    source_name: 'Guiame',
    published_at: '2026-12-18T11:00:00.000Z',
    created_at: '2026-12-18T11:00:00.000Z',
  },
  {
    id: 'fernandinho-dia-da-biblia-praia-do-forte-mata-sao-joao',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Fernandinho canta hoje em Praia do Forte na primeira celebração do Dia da Bíblia de Mata de São João',
    summary:
      'Mata de São João (BA) celebra pela primeira vez o Dia da Bíblia nesta quinta-feira (18), a partir das 20h, com show do cantor Fernandinho no Centro de Treinamento de Praia do Forte. A noite promete reunir moradores, famílias e visitantes em louvor e adoração.',
    content:
      'Praia do Forte, em Mata de São João, no litoral baiano, vive uma noite especial nesta quinta-feira, dia 18. A partir das 20h, o Centro de Treinamento recebe a primeira celebração do Dia da Bíblia do município, com um grande show do cantor Fernandinho, um dos nomes mais conhecidos da música cristã no Brasil.\n\nA iniciativa é da Prefeitura, por meio da Secretaria Municipal de Cultura e Esportes. Para a secretária Manuela Rates, trazer o Dia da Bíblia para Praia do Forte, com um artista tão representativo, é uma forma de honrar a fé do povo e fortalecer os momentos de união e espiritualidade na cidade.\n\nNo repertório do cantor estão canções que marcaram gerações de igrejas, como “Uma Nova História”, “Pra Sempre”, “Yeshua”, “Galileu” e “Nada Além do Sangue”. Segundo a secretaria, esta primeira edição abre espaço para que a celebração passe a fazer parte do calendário oficial da cidade.',
    source_url: null,
    source_name: 'Prefeitura de Mata de São João',
    published_at: '2026-12-18T11:00:00.000Z',
    created_at: '2026-12-18T11:00:00.000Z',
  },
  {
    id: 'jovens-cristaos-canticos-natal-seguidos-yangon-mianmar',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Jovens cristãos são seguidos ao sair para cantar cânticos de Natal em Yangon, em Mianmar',
    summary:
      'Um grupo de jovens cristãos que saiu para cantar cânticos de Natal em Yangon, maior cidade de Mianmar, foi seguido por um veículo sem identificação na noite de 14 de dezembro e precisou cancelar a atividade e se abrigar na casa de um amigo, segundo a organização CSW.',
    content:
      'A noite de cânticos de Natal terminou em fuga em Yangon, em Mianmar. Segundo a Christian Solidarity Worldwide (CSW), pouco depois das 20h30 de 14 de dezembro, jovens cristãos saíram de caminhonete, com violões, do bairro de Than Lan para cantar canções natalinas. No caminho, o motorista percebeu um veículo civil sem identificação seguindo o grupo de perto, acompanhando cada mudança de velocidade.\n\nReconhecendo o veículo como de equipes de recrutamento militar forçado, os jovens desistiram de cantar, fizeram desvios por várias ruas e telefonaram para um amigo cristão, que abriu o portão de casa para abrigá-los no distrito de Insein. Segundo um amigo do grupo, desde então eles têm medo de sair novamente para os cânticos.\n\nA CSW afirma que sequestros e detenções de jovens aumentaram em Yangon antes de uma nova convocação militar prevista para cerca de 20 de dezembro, e que igrejas e grupos de jovens em todo o país estão reduzindo encontros de Natal, cultos noturnos e cânticos públicos por medo. O presidente fundador da entidade, Mervyn Thomas, disse ser profundamente preocupante que jovens cristãos não possam nem se reunir para cantar no Natal, e pediu solidariedade internacional aos fiéis de Mianmar.',
    source_url: null,
    source_name: 'Christian Solidarity Worldwide',
    published_at: '2026-12-18T11:00:00.000Z',
    created_at: '2026-12-18T11:00:00.000Z',
  },
  {
    id: 'corais-evangelicos-natal-conquista-de-luz-vitoria-da-conquista',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Corais evangélicos de quatro igrejas abrem o fim de semana do Natal Conquista de Luz nesta sexta',
    summary:
      'O Encontro de Corais Evangélicos abre nesta sexta-feira (18) a programação do Natal Conquista de Luz, em Vitória da Conquista (BA), na Praça Tancredo Neves. Grupos de quatro igrejas se apresentam a partir das 19h e encerram juntos, às 22h, cantando “Aleluia”, de Händel.',
    content:
      'Vitória da Conquista, na Bahia, recebe nesta sexta-feira, dia 18, uma noite de música e fé na Praça Tancredo Neves. O Encontro de Corais Evangélicos abre o fim de semana do Natal Conquista de Luz 2026, programação gratuita que segue até domingo (20) com corais, ternos de Reis e artistas da região.\n\nParticipam grupos de quatro igrejas: os corais Rede e Centenário, da Igreja Batista Memorial do Centenário; o Coral Oásis de Louvor, da Igreja Batista Boa Vista; o coral da Primeira Igreja Batista Bíblica; e o Coral Louvor em Canto, da Igreja Evangélica Adonai. A recepção dos coristas começa às 18h30, a abertura é às 19h, e as cantoras Samara Andrade e Débora Vasconcelos se alternam com os grupos, cada um apresentando cinco músicas.\n\nO ponto alto da noite está marcado para as 22h, quando todos os corais se reúnem para interpretar juntos o “Aleluia”, de Georg Friedrich Händel. No sábado e no domingo, a programação continua com os ternos de Reis e bandas locais — um Natal que, em Conquista, também se celebra com a voz das igrejas da cidade.',
    source_url: null,
    source_name: 'Recôncavo Bahia',
    published_at: '2026-12-18T11:00:00.000Z',
    created_at: '2026-12-18T11:00:00.000Z',
  },
  {
    id: 'voz-meryl-streep-aslan-trailer-narnia-divide-cristaos',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Voz de Meryl Streep como Aslan no novo trailer de Nárnia divide cristãos e fãs de C.S. Lewis',
    summary:
      'O trailer de “Nárnia: O Sobrinho do Mago”, lançado na terça-feira (15), apresentou pela primeira vez a voz de Meryl Streep como Aslan. Como o leão é associado a Jesus Cristo na obra de C.S. Lewis, a escolha de uma voz feminina gerou críticas de pastores e comentaristas cristãos, mas também elogios de fãs.',
    content:
      'A Netflix divulgou na terça-feira, dia 15, o novo trailer de “Nárnia: O Sobrinho do Mago”, adaptação dirigida por Greta Gerwig do livro de C.S. Lewis. Na prévia, ao som de uma canção dos Rolling Stones, o leão Aslan, de juba colorida, cria Nárnia falando com a voz grave e rouca de Meryl Streep, de 77 anos. Nos três filmes anteriores da série, a voz de Aslan foi de Liam Neeson.\n\nA reação de parte do público cristão foi imediata. O pastor Denny Burk, professor do Seminário Teológico Batista do Sul, lembrou que Aslan é masculino na história original, assim como o Leão de Judá e o Salvador que ele simboliza, e avaliou que dar uma voz feminina ao personagem tem significado teológico. Outros críticos chamaram a escolha de grande erro e disseram que a voz soa fraca para o personagem. Houve também quem elogiasse: fãs destacaram a beleza das imagens e disseram que a voz de Streep dá a Aslan uma qualidade de outro mundo.\n\nGerwig explicou que procurava um ator com mais de 70 anos, com a sabedoria da experiência, para dar voz ao leão, e descreveu sua adaptação como uma “ópera rock”, já que, no livro, Nárnia ganha vida pelo canto de Aslan. Com orçamento estimado entre US$ 200 milhões e US$ 250 milhões, o filme estreia nos cinemas brasileiros em 11 de fevereiro de 2027 e chega ao streaming em 2 de abril.',
    source_url: null,
    source_name: 'NT Gospel',
    published_at: '2026-12-17T11:00:00.000Z',
    created_at: '2026-12-17T11:00:00.000Z',
  },
  {
    id: 'filme-biblico-zero-ad-topo-bilheteria-eua',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Filme bíblico “Zero A.D.”, sobre o nascimento de Jesus, estreia no topo da bilheteria nos EUA',
    summary:
      '“Zero A.D.: The Birth of Christ”, da Angel Studios, estreou em primeiro lugar na bilheteria dos Estados Unidos e do Canadá, com cerca de US$ 14 milhões no fim de semana de 11 a 13 de dezembro. É a primeira vez que um filme do estúdio lidera o ranking.',
    content:
      'A história do nascimento de Jesus chegou ao topo do cinema americano. O drama bíblico “Zero A.D.: The Birth of Christ”, da Angel Studios, estreou em primeiro lugar na bilheteria dos Estados Unidos e do Canadá no fim de semana de 11 a 13 de dezembro, com cerca de US$ 14 milhões arrecadados em 3.355 salas. O resultado superou, por pouco, o novo filme da franquia Jogos Vorazes, que ficou em segundo lugar, com US$ 13,2 milhões.\n\nDirigido por Alejandro Monteverde, o mesmo de “Som da Liberdade”, o filme se baseia no Evangelho de Mateus e acompanha Maria e José tentando proteger o menino Jesus de Herodes, o rei que ordenou a matança dos inocentes. O elenco traz nomes como Ben Mendelsohn, Deva Cassel, Sam Worthington e Jim Caviezel, conhecido por “A Paixão de Cristo”, no papel de Herodes.\n\nSegundo os dados de bilheteria, é a primeira vez que um lançamento da Angel Studios lidera o fim de semana nos Estados Unidos — um marco para o estúdio cristão de Utah, que cresceu com produções de fé financiadas com apoio do público. A liderança deve ser breve: nesta semana estreiam dois dos maiores lançamentos do ano, mas o feito, às vésperas do Natal, já entrou para a história do cinema cristão.',
    source_url: null,
    source_name: 'Tribuna Gospel',
    published_at: '2026-12-17T11:00:00.000Z',
    created_at: '2026-12-17T11:00:00.000Z',
  },
  {
    id: 'anderson-freire-eli-soares-mesmo-sendo-deus-dueto',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Anderson Freire e Eli Soares lançam dueto ao vivo “Mesmo Sendo Deus”',
    summary:
      'Anderson Freire e Eli Soares lançaram na segunda-feira (15) o single e o clipe de “Mesmo Sendo Deus (Ao Vivo)”, pela MK Music. A canção, escrita por Anderson, fala da soberania de Deus e do amor que chama o ser humano de filho.',
    content:
      'Dois dos nomes mais queridos da música gospel brasileira cantam juntos pela primeira vez ao vivo. Anderson Freire e Eli Soares lançaram na segunda-feira, dia 15, o single e o clipe oficial de “Mesmo Sendo Deus (Ao Vivo)”, já disponíveis nas plataformas digitais pela gravadora MK Music. O vídeo tem pouco mais de cinco minutos.\n\nA gravação aconteceu no Estúdio 6 da Quanta, no Polo Cine Vídeo, na Barra da Tijuca, no Rio de Janeiro, dentro de um repertório de dez faixas ao vivo. A canção, composta por Anderson Freire, era inédita nas apresentações públicas dos dois e fala da grandeza de Deus em contraste com a pequenez humana: mesmo sendo Deus acima de tudo, Ele chama o fiel de filho e o ama conhecendo tudo dele. A produção musical e os arranjos são de Ed Oliver.\n\nAnderson Freire, capixaba, venceu o Grammy Latino de 2016 com o álbum “Deus Não Te Rejeita” e é autor de sucessos como “Raridade” e “Acalma o Meu Coração”. Eli Soares, mineiro de Belo Horizonte, também tem um Grammy Latino, pelo álbum “Laboratório do Groove”, e é conhecido por “Me Ajude a Melhorar”. O encontro dos dois era aguardado pelos fãs e marca o fim de ano da música cristã com um louvor de adoração.',
    source_url: null,
    source_name: 'NT Gospel',
    published_at: '2026-12-17T11:00:00.000Z',
    created_at: '2026-12-17T11:00:00.000Z',
  },
  {
    id: 'ceia-solidaria-230-pessoas-porto-alegre',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Ceia Solidária acolhe 230 pessoas em Porto Alegre com refeição, roupas e atendimento gratuito',
    summary:
      'A Ceia Solidária da Igreja Universal reuniu cerca de 230 pessoas em situação de vulnerabilidade na noite de terça-feira (15), em Porto Alegre (RS). Além da ceia de Natal, os participantes receberam roupas e kits de higiene e tiveram banho, corte de cabelo e atendimentos médico e jurídico.',
    content:
      'A noite de terça-feira, dia 15, foi de mesa posta e acolhimento em Porto Alegre. A Ceia Solidária, promovida pela Igreja Universal por meio do UniSocial RS, reuniu cerca de 230 pessoas em situação de vulnerabilidade social na sede estadual da igreja, na capital gaúcha. O cardápio teve frutas, doces, panetones, aves assadas e outros pratos típicos de Natal, servidos em mesas montadas para receber os convidados.\n\nAntes e depois da refeição, os participantes receberam roupas e kits de higiene e puderam tomar banho, cortar o cabelo e a barba, cuidar das unhas e passar por atendimento médico e consultas jurídicas. O pastor Regis Carloto, coordenador do UniSocial RS, contou que a equipe formou um corredor de boas-vindas na entrada, pensando em quem está há anos longe da família. O bispo Sérgio Corrêa, líder da igreja no estado, participou da noite.\n\nEm todo o Rio Grande do Sul, cerca de 6 mil pessoas foram atendidas pela ação. A Ceia Solidária de 2026 acontece em várias partes do Brasil e do mundo: a previsão da organização era alcançar cerca de 185 mil pessoas em mais de 40 países, com dezenas de milhares de voluntários — um retrato de como, no Natal, a fé se traduz em serviço concreto a quem mais precisa.',
    source_url: null,
    source_name: 'NT Gospel',
    published_at: '2026-12-17T11:00:00.000Z',
    created_at: '2026-12-17T11:00:00.000Z',
  },
  {
    id: 'samuel-eleoterio-lanca-no-esconderijo-ultimo-single-2026',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Samuel Eleoterio lança “No Esconderijo”, seu último single de 2026, e prepara DVD para 2027',
    summary:
      'Samuel Eleoterio lançou nesta terça-feira (15) o single “No Esconderijo”, apresentado como seu último lançamento de 2026. Gravada ao vivo em Camaçari (BA), a canção fala de proteção e confiança em Deus e já prepara o caminho para o DVD que o cantor planeja para 2027.',
    content:
      'O cantor Samuel Eleoterio apresentou nesta terça-feira, dia 15 de dezembro, o single “No Esconderijo”, seu último lançamento musical de 2026. A faixa chegou às plataformas pela Universal Music Christian Group, em parceria com a Non Stop, e também ganhou videoclipe dirigido por Nicolas Miranda.\n\nComposta por Pablo Santana e produzida por UhGroove, a canção foi gravada ao vivo em Camaçari, na Bahia, e faz referência à história de Davi diante de Golias. A mensagem é de abrigo em Deus: Samuel diz querer que cada pessoa se sinta no esconderijo de Deus, protegida e com coragem para seguir, mesmo diante das dificuldades.\n\n“No Esconderijo” é o quarto single do cantor pela gravadora — antes vieram “Eu Vou Abrir o Mar”, “Mergulha” e “Vai na Marcha”. Samuel, de 27 anos, nasceu e cresceu em Queimados, na Baixada Fluminense, é membro da Assembleia de Deus Pentecostal e ficou conhecido pelo estilo que mistura corinhos pentecostais com pagodão baiano. Depois deste lançamento, ele prepara um DVD para 2027, com o primeiro single previsto para fevereiro.',
    source_url: null,
    source_name: 'NT Gospel',
    published_at: '2026-12-16T11:00:00.000Z',
    created_at: '2026-12-16T11:00:00.000Z',
  },
  {
    id: 'culto-guara-jovens-113-decisoes-cristo',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Culto ao ar livre no Guará reúne milhares de jovens e registra 113 decisões por Cristo',
    summary:
      'Um culto ao ar livre no Teatro de Arena do Guará, no Distrito Federal, reuniu milhares de jovens na sexta-feira (11). Segundo a organização, da missão Céu Na Terra Movement, 113 pessoas decidiram seguir a Cristo ao final da pregação.',
    content:
      'Milhares de jovens se reuniram na noite da última sexta-feira, dia 11, no Teatro de Arena do Guará, no Distrito Federal, para um culto ao ar livre promovido pela missão Céu Na Terra Movement. Em clima de quebrantamento, muitos ergueram as mãos, se emocionaram e participaram de momentos de oração pelos jovens presentes.\n\nA mensagem bíblica foi entregue pelo pastor Gilberto Araújo. Ao final, 113 pessoas decidiram entregar a vida a Cristo, segundo o evangelista João Paulo, líder do movimento, que celebrou nas redes sociais com a frase “Almas para Jesus!”. Participantes descreveram a noite como marcante e inesquecível.\n\nO encontro no Guará foi o último da missão em 2026. O Céu Na Terra Movement atua há cerca de dez anos em Brasília, levando o Evangelho a ruas e praças da capital, e centenas de pessoas já decidiram por Cristo nesses cultos. A noite também marcou a caminhada de João Paulo, que há dois anos precisou se afastar para tratar crises de ansiedade e síndrome do pânico e neste ano voltou aos eventos relatando melhora.',
    source_url: null,
    source_name: 'Rede Impacto Gospel',
    published_at: '2026-12-16T11:00:00.000Z',
    created_at: '2026-12-16T11:00:00.000Z',
  },
  {
    id: 'missionarios-brasileiros-togo-batismos-mulheres-vodu',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Missionários brasileiros no Togo relatam batismos e duas mulheres que deixaram o vodu',
    summary:
      'Os missionários Iranaldo e Luciana, brasileiros que atuam no Togo, na África Ocidental, relataram batismos programados para dezembro nas aldeias de Amakopê e Todomê e a decisão de duas mulheres que abandonaram o vodu e queimaram seus ídolos.',
    content:
      'Boas notícias chegam do campo missionário no Togo, país da África Ocidental. Os missionários brasileiros Iranaldo e Luciana divulgaram em carta recente os avanços do trabalho de evangelização, entre eles a decisão de duas mulheres de abandonar as práticas do vodu, religião tradicional da região, e queimar os ídolos que guardavam em casa — um gesto que o casal considera um marco para a comunidade local.\n\nO casal também anunciou batismos programados para este mês de dezembro nas aldeias de Amakopê e Todomê. Iranaldo e Luciana fazem parte do Projeto Luz, iniciativa da Junta Administrativa de Missões da Convenção Batista Nacional (JAMI). Na formação de líderes, o Instituto Ethnos, em parceria com a JAMI, capacita obreiros nativos, com o segundo módulo previsto para fevereiro de 2027.\n\nEntre os desafios do projeto está a construção de uma casa pastoral em uma das aldeias: já foram arrecadados R$ 6.500, mas ainda faltam R$ 11.500 para concluir a obra, esperada para 2027. Pelo segundo ano seguido, crianças de uma igreja parceira no Brasil enviaram presentes de Natal às crianças da igreja togolesa — um laço de solidariedade entre as duas comunidades.',
    source_url: null,
    source_name: 'Rede Impacto Gospel',
    published_at: '2026-12-16T11:00:00.000Z',
    created_at: '2026-12-16T11:00:00.000Z',
  },
  {
    id: 'josue-1-9-versiculo-do-ano-2026-brasil',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Josué 1:9 é o versículo do ano de 2026 no Brasil: “seja forte e corajoso”',
    summary:
      'Josué 1:9 foi o versículo com maior engajamento no App da Bíblia no Brasil em 2026, segundo a YouVersion. No ranking mundial, o primeiro lugar ficou com Romanos 12:2, e o termo mais buscado pelos brasileiros foi “Salmo 91”, seguido de “ansiedade”.',
    content:
      '“Seja forte e corajoso” foi a palavra que mais movimentou os leitores da Bíblia no celular no Brasil em 2026. A YouVersion, organização responsável pelo App da Bíblia, anunciou no dia 2 de dezembro que Josué 1:9 liderou o engajamento dos usuários brasileiros no ano. No ranking mundial, o primeiro lugar ficou com Romanos 12:2, sobre a renovação da mente, e Josué 1:9 veio logo atrás, liderando também na América Latina, na Europa, no Oriente Médio e no Norte da África.\n\nNo Brasil, completam os três primeiros lugares Romanos 12:2 e Filipenses 4:6, o versículo que troca a ansiedade por oração e gratidão. O tema aparece com força no levantamento: “ansiedade” foi o segundo termo mais buscado no aplicativo pelos brasileiros, atrás apenas de “Salmo 91”, e três dos dez versículos mais engajados falam diretamente do assunto. Para Nando Valente, que lidera a YouVersion no Brasil, o brasileiro reconhece o tamanho dos desafios, mas não desanima.\n\nSegundo a organização, mais de 1,1 milhão de brasileiros usam seus aplicativos todos os dias, e o Domingo de Páscoa de 2026 foi o dia de maior movimento da história do app no mundo, com 21,6 milhões de pessoas. Josué 1:9 nasceu em um momento de luto e mudança: Moisés havia morrido, e Deus repetiu três vezes a Josué a ordem de ser forte e corajoso, prometendo estar com ele por onde andasse — uma promessa que segue falando ao coração de quem fecha o ano enfrentando decisões difíceis.',
    source_url: null,
    source_name: 'Vox Gospel FM',
    published_at: '2026-12-16T11:00:00.000Z',
    created_at: '2026-12-16T11:00:00.000Z',
  },
  {
    id: 'festival-louvai-taguaparque-15-mil-alimento',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Festival Louvai espera 15 mil pessoas no Taguaparque, com entrada por 1 kg de alimento',
    summary:
      'A segunda edição do Festival Louvai acontece de 17 a 19 de dezembro no Taguaparque, em Taguatinga (DF), sempre a partir das 19h. A expectativa é reunir cerca de 15 mil fiéis em três noites de oração e louvor, com Lagoinha Music, Disco Praise, Banda Renovo e Xote Santo, e entrada mediante a doação de 1 kg de alimento não perecível.',
    content:
      'Taguatinga, no Distrito Federal, se prepara para três noites de louvor ao ar livre. De quinta-feira (17) a sábado (19), o Taguaparque recebe a segunda edição do Festival Louvai, celebração gospel que promete reunir cerca de 15 mil fiéis do DF e de regiões vizinhas. Para entrar, basta entregar 1 kg de alimento não perecível na entrada — os alimentos arrecadados são uma forma de o festival também servir a quem mais precisa.\\n\\nA programação começa às 19h em todas as noites e mistura shows e mensagens. Na quinta, a abertura é com o pastor Daylisson Warley e o Coral Avivarei, seguida de Lagoinha Music e Disco Praise. Na sexta, sobem ao palco a Banda Renovo e o Xote Santo. No sábado, o encerramento fica com a Banda Family e os Jovens da Capital, sempre com momentos de oração fechando a noite.\\n\\nO festival é organizado pelo Instituto Cerrado Brasil, com apoio da Secretaria de Turismo do DF, que vê no encontro uma forma de fortalecer o turismo religioso na capital e movimentar o comércio, o transporte e a hotelaria de Taguatinga. A primeira edição, em agosto de 2025, levou ao mesmo parque nomes como Bruna Karla, Aline Barros e Eli Soares.',
    source_url: null,
    source_name: 'Acontece DF',
    published_at: '2026-12-15T11:00:00.000Z',
    created_at: '2026-12-15T11:00:00.000Z',
  },
  {
    id: 'padre-fabio-de-melo-25-anos-sacerdocio-icara',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Padre Fábio de Melo celebra hoje 25 anos de sacerdócio com missa em Içara transmitida ao vivo',
    summary:
      'A missa em ação de graças pelos 25 anos de sacerdócio do padre Fábio de Melo acontece nesta terça-feira (15), ao meio-dia, na Basílica Santuário Sagrado Coração Misericordioso de Jesus, em Içara (SC). A celebração terá transmissão ao vivo pela TV Canção Nova e pela plataforma CN Plus.',
    content:
      'Esta terça-feira, dia 15 de dezembro, é dia de jubileu para o padre Fábio de Melo. Ao meio-dia, ele celebra a missa em ação de graças pelos seus 25 anos de sacerdócio na Basílica Santuário Sagrado Coração Misericordioso de Jesus, em Içara, Santa Catarina. Quem não puder estar presente poderá acompanhar ao vivo pela TV Canção Nova e pela plataforma de streaming CN Plus.\\n\\nAo longo desses 25 anos, guiado pelo lema “E a sorrir, pronunciaste meu nome”, o padre Fábio evangelizou também pela música e pela literatura, com álbuns conhecidos do público religioso e mais de 3,5 milhões de livros vendidos no Brasil. O mais recente, “No divã da oração: a dimensão terapêutica da espiritualidade”, terceiro dele pela editora Canção Nova, foi lançado neste fim de semana durante o Hosana Brasil 2026 e estará à venda na livraria da Basílica no dia da missa.\\n\\nToda quarta-feira, às 22h, o padre apresenta na TV Canção Nova o programa “Direção Espiritual”, em que reflete sobre situações do cotidiano à luz da fé. A missa de hoje coroa um fim de semana de celebrações da comunidade, que sediou de 10 a 13 de dezembro o acampamento Hosana Brasil.',
    source_url: null,
    source_name: 'Guaira News',
    published_at: '2026-12-15T11:00:00.000Z',
    created_at: '2026-12-15T11:00:00.000Z',
  },
  {
    id: 'regis-danese-lanca-single-familia-com-esposa-e-filhos',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Régis Danese lança hoje a canção “Família”, cantada com a esposa e os filhos',
    summary:
      'Régis Danese apresentou nesta segunda-feira (15) o single “Família”, gravado ao lado da esposa, Kelly, e dos filhos Brenda e Bruno Danese, com clipe dirigido por Fábio Portrait. A faixa faz parte do novo projeto do cantor pela Universal Music Christian Group.',
    content:
      'A família Danese canta unida em um lançamento que chegou nesta segunda-feira, dia 15. Régis Danese apresentou o single “Família”, interpretado ao lado da esposa, Kelly, e dos filhos Brenda e Bruno Danese. A canção ganhou também um clipe, dirigido por Fábio Portrait, e já está nas plataformas pela Universal Music Christian Group, gravadora com a qual o cantor assinou contrato em outubro.\\n\\nPara Régis, cantar sobre a família é falar da própria verdade: segundo ele, a família é o maior patrimônio e o porto seguro, e interpretar a canção com os seus foi algo muito impactante. O desejo dele é que a música aproxime outras famílias, ensine o perdão e lembre que, sem Deus e sem a família, não somos nada.\\n\\nO single sucede o medley “O Escudo / Sou um Milagre”, lançado em novembro com o grupo Voz da Verdade, primeira faixa do projeto audiovisual “Casa de Milagres”, gravado na Igreja Videira, em Uberlândia (MG), diante de cerca de duas mil pessoas. Conhecido em todo o país por “Faz um Milagre em Mim”, Régis constrói o novo trabalho sobre três pilares que marcam sua caminhada: fé, família e igreja.',
    source_url: null,
    source_name: 'Gazeta da Notícia',
    published_at: '2026-12-15T11:00:00.000Z',
    created_at: '2026-12-15T11:00:00.000Z',
  },
  {
    id: 'selo-argila-2-mil-anos-monte-templo-hanukkah',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Selo de argila de mais de 2 mil anos é encontrado em terra do Monte do Templo, em Jerusalém',
    summary:
      'Um pequeno selo de argila do período helenístico foi encontrado por um turista colombiano ao peneirar terra do Monte do Templo, em Jerusalém. A peça, usada para lacrar documentos em papiro e com a imagem de Tique, é a primeira do tipo registrada na cidade e é ligada pelos pesquisadores ao tempo de Antíoco IV, o rei da história do Hanukkah.',
    content:
      'Um achado pequeno no tamanho, mas grande na história: um selo de argila de mais de 2 mil anos foi encontrado por um turista colombiano enquanto peneirava terra retirada do Monte do Templo, em Jerusalém, dentro do projeto de peneiração que examina esse material há mais de duas décadas. A descoberta foi anunciada na semana passada, a poucos dias do Hanukkah, a Festa da Dedicação.\\n\\nA peça, chamada pelos arqueólogos de bulla, servia para lacrar documentos enrolados em papiro e evitar que fossem abertos sem autorização — ela ainda guarda marcas das fibras do papiro, que se desfez com o tempo. De um lado, traz o busto de Tique, a deusa grega da fortuna, com uma coroa em forma de muralha. Segundo os pesquisadores, é o primeiro selo desse tipo registrado em Jerusalém, e a datação provisória o coloca no período helenístico, entre cerca de 332 e 63 a.C.\\n\\nO que mais chama a atenção é a semelhança da peça com moedas e selos do reinado de Antíoco IV Epífanes, o rei cuja perseguição aos judeus, em 167 a.C., deu origem à revolta dos Macabeus e à rededicação do Templo — o episódio celebrado no Hanukkah, a mesma festa que, séculos depois, o Evangelho de João registra Jesus celebrando em Jerusalém (João 10.22-23). Os próximos passos são analisar os minerais da argila para descobrir se o documento foi selado em Jerusalém ou se chegou de outra cidade da região.',
    source_url: null,
    source_name: 'Conexão Fé News',
    published_at: '2026-12-15T11:00:00.000Z',
    created_at: '2026-12-15T11:00:00.000Z',
  },
  {
    id: 'expansao-festival-niteroi-noite-adoracao-decisoes',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Expansão Festival reúne vozes do gospel hoje em Niterói para uma noite de adoração e decisões',
    summary:
      'Niterói (RJ) recebe nesta segunda-feira (14), às 19h, o Expansão Festival 2026, no Ministério Apostólico Kadosh Itaipu. A noite reúne Wilian Nascimento, Keller Silva, Sávio Ferreira e Andreza Azevedo, com um memorial sobre fé e escolhas inspirado na trajetória de Whitney Houston.',
    content:
      'A noite desta segunda-feira, dia 14 de dezembro, promete ser de louvor em Niterói, no Rio de Janeiro. A partir das 19h, o Studio Expansão apresenta o Expansão Festival 2026 no Ministério Apostólico Kadosh Itaipu, na Avenida Central Ewerton Xavier, 2525, em Maravista. A proposta é uma noite de adoração, comunhão e uma mensagem que vai além da música, com ingressos a partir de R$ 24.\\n\\nEntre os convidados estão Wilian Nascimento, um dos grandes nomes do gospel nacional, conhecido por canções como “Era Você” e “Agir de Deus” e indicado ao Grammy Latino pelo álbum “Não Vou Desistir”; Keller Silva, que se destacou no programa de calouros de Raul Gil em 2024; o barítono Sávio Ferreira; e a ministra Andreza Azevedo. A fonoaudióloga Vivian Veríssimo, preparadora vocal de artistas como Elaine Martins e Aline Barros, também participa.\\n\\nUm dos momentos mais aguardados é o memorial “O Poder de uma Escolha”, homenagem à trajetória de Whitney Houston com atenção às raízes dela na igreja e à relação entre fé, carreira, decisões e propósito. A ideia do festival é lembrar que toda escolha abre um caminho — e que as decisões de hoje marcam os destinos de amanhã.',
    source_url: null,
    source_name: 'Muvuca',
    published_at: '2026-12-14T11:00:00.000Z',
    created_at: '2026-12-14T11:00:00.000Z',
  },
  {
    id: 'portas-abertas-direito-de-crer-70-paises',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Portas Abertas: conhecer Jesus é direito de todos, mas a fé cristã é limitada em mais de 70 países',
    summary:
      'No Dia Internacional dos Direitos Humanos, a Missão Portas Abertas lembrou que em mais de 70 países a prática da fé cristã é proibida ou sofre limitações, e convidou as igrejas brasileiras a interceder. O tema “Direito de crer” será o lema do Domingo da Igreja Perseguida 2027.',
    content:
      'Toda pessoa no mundo tem o direito de saber quem é Jesus. A frase do Irmão André, fundador da Missão Portas Abertas, voltou a ser destacada pela organização na quinta-feira (10), Dia Internacional dos Direitos Humanos. Segundo a missão, em mais de 70 países a prática da fé cristã é proibida ou sofre limitações, mesmo com a liberdade de crença prevista na Declaração Universal dos Direitos Humanos.\\n\\nPara mostrar o custo desse direito, a Portas Abertas contou a história de uma jovem de 16 anos da Península Arábica que decidiu seguir a Cristo em um acampamento, depois de cinco anos frequentando um centro comunitário. Ela e a irmã se mudaram de cidade, foram proibidas pela mãe de voltar ao centro e hoje são obrigadas a estudar diariamente o livro sagrado de outra religião. Por segurança, a missão não divulga a cidade nem a rede de apoio que acompanha a adolescente.\\n\\nDiante desse cenário, a organização pede que as igrejas brasileiras orem por quem enfrenta pressões semelhantes, lembrando Romanos 10.14: “como poderão ouvir, se a mensagem não for anunciada?”. O mesmo tema orienta o Domingo da Igreja Perseguida (DIP) 2027, marcado para 23 de maio, com o lema “Direito de crer” e foco especial nos cristãos que perdem direitos ao se converter, sobretudo na Índia e no Nepal. As inscrições das igrejas já estão abertas e são gratuitas.',
    source_url: null,
    source_name: 'Crentes News',
    published_at: '2026-12-14T11:00:00.000Z',
    created_at: '2026-12-14T11:00:00.000Z',
  },
  {
    id: 'lampada-argila-primeiro-templo-muro-lamentacoes',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Lâmpada de argila da época do Primeiro Templo é revelada sob o Muro das Lamentações, em Jerusalém',
    summary:
      'Uma lâmpada de óleo de cerca de 3 mil anos, da época do Primeiro Templo de Salomão, foi encontrada em escavações sob a explanada do Muro das Lamentações e apresentada durante o Janucá, a festa das luzes. A peça, simples e de borda dobrada, está exposta ao público por tempo limitado.',
    content:
      'Arqueólogos encontraram uma lâmpada de óleo de aproximadamente três mil anos durante escavações sob a explanada do Muro das Lamentações, em Jerusalém. O artefato é da época do Primeiro Templo de Salomão e foi apresentado pela Fundação do Patrimônio do Muro Ocidental na última segunda-feira, coincidindo com a celebração de Janucá, a festa judaica das luzes.\\n\\nFeita de argila, com um desenho simples de borda dobrada onde se apoiava o pavio, a lâmpada mostra como as famílias de Jerusalém iluminavam suas casas naquele período — que vai da construção do Templo de Salomão, no século X a.C., até a destruição pelos babilônios, em 586 a.C. O modelo simples, aliás, inspirou lâmpadas fabricadas séculos depois.\\n\\nA peça está sendo exibida ao público junto com outras lâmpadas antigas, em visitas guiadas ao sítio arqueológico das Novas Descobertas do Muro, aberto pela primeira vez por tempo limitado. Não é o primeiro achado do período na área: em 2018, foi apresentada uma impressão de selo de cerca de 2.700 anos com a inscrição “governador da cidade”, título citado na Bíblia em 2 Reis 23.8 e 2 Crônicas 34.8.',
    source_url: null,
    source_name: 'Gospel Mais',
    published_at: '2026-12-14T11:00:00.000Z',
    created_at: '2026-12-14T11:00:00.000Z',
  },
  {
    id: 'voos-norte-haiti-radio-crista-esperanca',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Voos voltam ao norte do Haiti e rádio cristã leva esperança a comunidades isoladas',
    summary:
      'Depois de quase dois anos suspensos, os voos entre Miami e Cap-Haïtien, no norte do Haiti, foram retomados. Enquanto isso, a rádio cristã 4VEH segue levando o Evangelho a regiões rurais do país, onde líderes locais encontram na programação ânimo diário para servir suas comunidades.',
    content:
      'Depois de quase dois anos de suspensão, os voos diários da American Airlines entre Miami e Cap-Haïtien, no norte do Haiti, voltaram a operar. O primeiro voo foi feito por uma tripulação inteiramente haitiana, que fala crioulo. A capital, Porto Príncipe, ficou fora da retomada: por preocupações com a segurança, as restrições a voos comerciais por lá seguem até março de 2027.\\n\\nPara Kate Michel, da Radio-TV 4VEH, parceira da Rádio Trans Mundial, a reabertura é um sinal encorajador, porque a situação de segurança no norte do país é diferente da das áreas da capital mais atingidas pela violência. Enquanto a aviação se reorganiza, a emissora cristã mantém seu papel de levar o Evangelho a localidades afastadas, onde o rádio é, muitas vezes, o contato diário com a Palavra de Deus.\\n\\nMichel contou o caso de uma líder de igreja de uma comunidade rural marcada pela pobreza, para quem a programação da 4VEH se tornou fonte diária de ânimo para levar esperança aos vizinhos. Ela pediu orações pela proteção e pelo sustento dos trabalhadores da rádio e para que Deus multiplique o alcance da mensagem — um retrato de como a igreja local segue mostrando, em meio à crise, que Deus não esqueceu o Haiti.',
    source_url: null,
    source_name: 'Rede Impacto Gospel',
    published_at: '2026-12-14T11:00:00.000Z',
    created_at: '2026-12-14T11:00:00.000Z',
  },
  {
    id: 'louva-taua-2026-encerramento-marco-feliciano',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Louva Tauá encerra hoje no Pará com pregação de Marco Feliciano e show de Alisson Santos',
    summary:
      'Santo Antônio do Tauá (PA) recebe neste domingo (13) a última noite do Louva Tauá 2026, um dos maiores eventos de louvor do estado. Foram três noites promovidas pelas igrejas pentecostais da região com a Prefeitura, com Alisson Santos, pastor Jairinho, William Nascimento e Marco Feliciano.',
    content:
      'A cidade de Santo Antônio do Tauá, no Pará, vive neste domingo, dia 13 de dezembro, o encerramento do Louva Tauá 2026, encontro de louvor, adoração e pregação que movimentou o município durante todo o fim de semana. O evento, que começou na sexta-feira (11), é apontado como um dos maiores do gênero no estado.\\n\\nA iniciativa é das igrejas pentecostais de Santo Antônio do Tauá e da região, em parceria com a Prefeitura. A abertura, na sexta, foi com a Cruzada Evangelística “Santo Antônio do Tauá Para Cristo”, com o cantor Alisson Santos e o pastor Jairinho. No sábado (12), o palco recebeu William Nascimento e atrações locais, a partir das 18h.\\n\\nPara a noite de encerramento, neste domingo a partir das 18h, estão previstos novos shows de Alisson Santos e de artistas locais, além da pregação e do show do pastor e deputado federal Marco Feliciano. Três noites seguidas de programação gratuita mostram a força da mobilização das igrejas locais quando trabalham juntas pela cidade.',
    source_url: null,
    source_name: 'Imediato Online',
    published_at: '2026-12-13T11:00:00.000Z',
    created_at: '2026-12-13T11:00:00.000Z',
  },
  {
    id: 'dia-da-biblia-2026-biblia-igreja-e-missao',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Dia da Bíblia é celebrado hoje em todo o Brasil com o tema “Bíblia, Igreja e Missão”',
    summary:
      'Igrejas de todo o país celebram neste domingo (13) o Dia da Bíblia, no segundo domingo de dezembro. O tema de 2026 da Sociedade Bíblica do Brasil é “Bíblia, Igreja e Missão”, inspirado em Atos 12.24: “a palavra de Deus crescia e se multiplicava”.',
    content:
      'Este domingo, 13 de dezembro, é o Dia da Bíblia no Brasil. Celebrada sempre no segundo domingo de dezembro, a data entrou para o calendário oficial do país em 2001, pela Lei Federal 10.335, e é uma oportunidade de colocar as Escrituras em evidência e lembrar a importância delas para a vida, para a Igreja e para a sociedade.\\n\\nPara 2026, a Sociedade Bíblica do Brasil (SBB) escolheu o tema “Bíblia, Igreja e Missão”, inspirado em Atos 12.24 — “Entretanto, a palavra de Deus crescia e se multiplicava”. A entidade preparou recursos para famílias, igrejas e comunidades de todo o país e uma jornada de seis semanas para o Mês da Bíblia, ligando reflexão bíblica, igreja e missão, com temas como a Palavra que chama e envia, que atravessa fronteiras e que transforma e restaura.\\n\\nA SBB sugere muitas formas de viver a data: momentos de leitura bíblica, cultos especiais, ações evangelísticas, encontros entre gerações e distribuição das Escrituras. A comemoração nasceu em 1549, na Grã-Bretanha, chegou ao Brasil em 1850 com os primeiros missionários evangélicos e teve sua primeira celebração pública em 1948, no Monumento do Ipiranga, em São Paulo — o mesmo ano da fundação da SBB.',
    source_url: null,
    source_name: 'Ultimato',
    published_at: '2026-12-13T11:00:00.000Z',
    created_at: '2026-12-13T11:00:00.000Z',
  },
  {
    id: 'renascer-praise-grava-26-album-remember-sao-paulo',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Renascer Praise grava o 26º álbum, “Remember”, em São Paulo com ingressos esgotados',
    summary:
      'O Renascer Praise gravou neste sábado (12), às 19h, na Renascer Arena, em São Paulo, o seu 26º álbum, “Remember”. Os ingressos presenciais esgotaram, e a noite teve participações de Get Worship, Julliany Souza e Midian Lima, com transmissão on-line ao vivo.',
    content:
      'Um dos grupos de louvor mais conhecidos do Brasil viveu uma noite histórica neste sábado, dia 12 de dezembro. O Renascer Praise gravou, às 19h, na Renascer Arena, em São Paulo, o seu 26º álbum, intitulado “Remember”, em uma noite de louvor e adoração com megaestrutura preparada para o público.\\n\\nOs ingressos presenciais se esgotaram, mas quem não pôde estar presente acompanhou de qualquer lugar pela transmissão Renascer Praise 26 Live Experience, na plataforma Hotmart, que fica disponível para assistir depois quantas vezes quiser. A gravação contou com participações especiais do Get Worship, da cantora Julliany Souza e da pastora Midian Lima.\\n\\nLiderado pela bispa Sonia Hernandes, o grupo soma mais de 35 anos de trajetória, 25 álbuns inéditos e uma indicação ao Grammy Latino. O projeto anterior, “Céus Abertos”, lançado em julho de 2026 em celebração aos 35 anos do ministério, acumula milhões de reproduções nas plataformas. Para a bispa Sonia, os louvores do grupo nascem de momentos de oração e de experiências vividas com Deus — e é isso que o novo álbum quer compartilhar.',
    source_url: null,
    source_name: 'Business Week',
    published_at: '2026-12-13T11:00:00.000Z',
    created_at: '2026-12-13T11:00:00.000Z',
  },
  {
    id: 'igreja-de-cristo-no-brasil-94-anos-natal-novo-som',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Igreja de Cristo no Brasil celebra 94 anos em Natal com culto festivo e show da banda Novo Som',
    summary:
      'A Igreja de Cristo no Brasil comemorou 94 anos neste sábado (12) com um Culto Festivo no Palácio dos Esportes Djalma Maranhão, em Natal (RN). A noite gratuita reuniu caravanas de RN, PB, PE e PA, com a banda Novo Som e a ministração do presbítero Edson Simões.',
    content:
      'Natal foi palco, neste sábado, dia 12 de dezembro, de uma grande festa de fé: a Igreja de Cristo no Brasil (ICB) celebrou 94 anos de história com um Culto Festivo no Palácio dos Esportes Djalma Maranhão. Sob o tema “Farol que alumia as nações”, a celebração começou às 18h e reuniu fiéis e caravanas de toda a Região Leste — Rio Grande do Norte, Paraíba, Pernambuco e Pará.\\n\\nO destaque musical da noite foi a banda Novo Som, referência da música cristã nacional, ao lado de bandas locais e dos corais da Umic e da Urmic, as uniões de mocidade da igreja. A ministração da Palavra ficou com o presbítero Edson Simões. A entrada foi gratuita, com acesso controlado por pulseiras de identificação em quantidade limitada.\\n\\nA denominação nasceu oficialmente em 1932, em Mossoró (RN), fruto do trabalho missionário liderado pelo pastor Manoel Higino de Souza, o pastor Higino, com o desejo de viver um cristianismo simples, fundamentado nas Escrituras. De solo potiguar, a mensagem se espalhou pelo sertão e pelo litoral nordestino, alcançou todas as regiões do Brasil e chegou a outros países — uma história de quase um século que a festa em Natal fez questão de relembrar.',
    source_url: null,
    source_name: 'Blog do Jair Bala',
    published_at: '2026-12-13T11:00:00.000Z',
    created_at: '2026-12-13T11:00:00.000Z',
  },
  {
    id: 'ataques-nigeria-mais-de-100-cristaos-protecao-natal',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Ataques deixam mais de 100 cristãos mortos na Nigéria e entidades pedem proteção reforçada no Natal',
    summary:
      'Uma série de ataques entre 2 e 5 de dezembro contra 11 comunidades de maioria cristã no estado de Plateau, na Nigéria, deixou mais de 100 mortos e milhares de deslocados. Organizações cristãs pedem expansão urgente da proteção militar durante o Natal.',
    content:
      'Comunidades cristãs do estado de Plateau, no centro da Nigéria, viveram dias de terror no início de dezembro. Segundo a organização Ajuda à Igreja que Sofre (ACN), ataques realizados entre os dias 2 e 5 deixaram 134 mortos, mais de 2 mil pessoas deslocadas e mais de 2 mil construções destruídas pelo fogo, entre igrejas, casas e depósitos de alimentos. A CSW Nigéria, que reuniu dados com líderes locais e testemunhas, verificou 96 óbitos e aponta supostos militantes fulanis armados como autores dos ataques a 11 comunidades das regiões de Barkin Ladi e Bokkos.\\n\\nEntre os locais mais atingidos está a comunidade de Ex-land, onde 45 pessoas morreram — entre elas uma família de nove integrantes e o reverendo Stephen Nuhu, da Igreja de Cristo nas Nações, morto em um incêndio em sua residência. Diante da escalada, o diretor-executivo da CSW, Scot Bower, pediu às autoridades assistência emergencial aos sobreviventes e uma expansão urgente da presença militar durante a temporada de Natal, não só em Plateau, mas em todas as regiões do centro e do norte do país onde cristãos enfrentam risco elevado.\\n\\nO governador de Plateau, Caleb Mutfwang, suspendeu temporariamente campanhas políticas e proibiu a circulação de motocicletas após as 17h, medida contra o transporte usado pelas milícias. Igrejas e casas viraram abrigos provisórios, com falta de comida e água, e a ACN pede ajuda urgente com alimentos, cobertores, medicamentos e apoio psicológico. O episódio reacende o temor de novos ataques no Natal — em 2023, ao menos 160 pessoas morreram em Plateau nessa época — e pede a oração da Igreja em todo o mundo.',
    source_url: null,
    source_name: 'Folha Gospel',
    published_at: '2026-12-12T11:00:00.000Z',
    created_at: '2026-12-12T11:00:00.000Z',
  },
  {
    id: 'batistas-curitiba-missao-maranhao-pescadores',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Batistas de Curitiba levam missão a comunidades de pescadores no Maranhão',
    summary:
      'O Ministério de Missões da Primeira Igreja Batista de Curitiba realizou, de 3 a 9 de dezembro, a Missão Maranhão: voluntários serviram ao lado de missionários e igrejas locais em comunidades de pescadores, com cuidado, convivência e anúncio do Evangelho.',
    content:
      'Uma equipe da Primeira Igreja Batista de Curitiba viajou ao Maranhão para uma semana de serviço cristão junto a comunidades de pescadores. A Missão Maranhão, organizada pelo Ministério de Missões da igreja, aconteceu entre os dias 3 e 9 de dezembro e reuniu voluntários dispostos a servir ao lado de missionários e igrejas que já atuam de forma permanente na região.\\n\\nA proposta foi além dos cultos: cuidado com as pessoas, convivência com os moradores e anúncio do Evangelho no contato direto com a realidade da pesca. Para os voluntários, que deixaram a rotina de uma igreja urbana no Paraná, a experiência foi de aproximação com outra forma de vida comunitária — e de aprendizado com as lideranças cristãs que conhecem de perto o território.\\n\\nA equipe não chegou para substituir ninguém: atuou como parceira de um trabalho que já existia. Para o meio evangélico, a iniciativa mostra como uma igreja local pode estruturar missões de curta duração com participação voluntária, apoiando quem serve o ano inteiro — um retrato de cooperação entre igrejas de regiões diferentes do Brasil em favor das mesmas comunidades.',
    source_url: null,
    source_name: 'Folha Evangélica',
    published_at: '2026-12-12T11:00:00.000Z',
    created_at: '2026-12-12T11:00:00.000Z',
  },
  {
    id: 'procura-adultos-sacramentos-sao-paulo-renascenca',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Procura de adultos por batismo e crisma cresce 80% em paróquia de São Paulo e padre fala em renascença da fé',
    summary:
      'Na Paróquia Nossa Senhora do Brasil, em São Paulo, o número anual de crismados cresceu cerca de 80% entre 2023 e 2025, e 774 pessoas já se inscreveram na catequese de adultos para 2027. Levantamento da CNBB registrou 35.606 batismos de adultos na Vigília Pascal de 2026.',
    content:
      'Cada vez mais adultos estão buscando os sacramentos da Igreja em São Paulo. Na Paróquia Nossa Senhora do Brasil, o número anual de crismados cresceu cerca de 80% entre 2023 e 2025 — foram 397 em 2023, 552 em 2024 e 717 em 2025. Para o pároco, padre Michelino Roberto, o movimento é sinal de uma verdadeira renascença do catolicismo, conduzida pelo Espírito Santo. Segundo ele, 774 pessoas já se inscreveram na catequese de adultos para 2027.\\n\\nNo sábado passado, dia 5, 226 fiéis da paróquia receberam a crisma na Catedral da Sé, em celebração com o arcebispo de São Paulo, cardeal Odilo Pedro Scherer. Outros 230 devem receber o sacramento hoje, dia 12, também na catedral. Neste ano, cerca de 200 adultos receberam o batismo e 400 fizeram a primeira comunhão na paróquia. A coordenadora da catequese, Fabiana Ribeiro do Valle Smith, conta que a procura hoje é espontânea: antes, a maioria era de noivos preparando o casamento; agora, a maioria chega por indicação de quem já passou pela catequese ou por buscas na internet.\\n\\nO fenômeno não é só paulistano. Um levantamento da Conferência Nacional dos Bispos do Brasil (CNBB), com dados de 16 regionais, registrou 35.606 batismos de adultos na Vigília Pascal de 2026, e entre os regionais que enviaram dados nos dois anos o crescimento foi de 40,7%. Para os catequistas, por trás dos números estão histórias de busca por sentido e verdade — como a de jovens que conheceram a fé pelo testemunho de amigos e pelas redes sociais e decidiram, já adultos, receber os sacramentos.',
    source_url: null,
    source_name: 'ACI Digital',
    published_at: '2026-12-12T11:00:00.000Z',
    created_at: '2026-12-12T11:00:00.000Z',
  },
  {
    id: 'igreja-adventista-missao-do-sahy-inauguracao',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Igreja Adventista da Missão do Sahy inaugura novo templo hoje em Senhor do Bonfim (BA)',
    summary:
      'A comunidade adventista da Missão do Sahy, em Senhor do Bonfim (BA), inaugura neste sábado (12), a partir das 16h, a nova estrutura da Igreja Adventista do Sétimo Dia local, em uma tarde de celebração, louvor e gratidão aberta a toda a população.',
    content:
      'Este sábado, dia 12 de dezembro, é dia de festa para os adventistas da Missão do Sahy, em Senhor do Bonfim, na Bahia. A partir das 16h, será inaugurada a nova estrutura da Igreja Adventista do Sétimo Dia da localidade, em uma programação especial de celebração, louvor e agradecimento a Deus.\\n\\nA expectativa é reunir fiéis, moradores da comunidade, visitantes, autoridades, lideranças e representantes da imprensa. Para a congregação, o novo templo é um sonho realizado — fruto de fé, união, esforço e dedicação de todos que contribuíram para que a obra se tornasse realidade.\\n\\nA igreja convida toda a população a participar da tarde de inauguração e conhecer a nova casa de adoração. Momentos como este mostram a força das comunidades de fé do interior baiano, que constroem, juntas, os espaços onde vão louvar, servir e acolher as próximas gerações.',
    source_url: null,
    source_name: 'Nonato Notícias',
    published_at: '2026-12-12T11:00:00.000Z',
    created_at: '2026-12-12T11:00:00.000Z',
  },
  {
    id: 'marcha-para-jesus-rio-2027-primeiras-atracoes',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Marcha Para Jesus do Rio anuncia as primeiras atrações da 20ª edição, marcada para 22 de maio de 2027',
    summary:
      'A Marcha Para Jesus do Rio de Janeiro chega à 20ª edição no dia 22 de maio de 2027 e já confirmou os cinco primeiros nomes da música gospel: Thalles Roberto, Maria Marçal, Midian Lima, Paulo Neto e Samuel Eleotério.',
    content:
      'A 20ª edição da Marcha Para Jesus do Rio de Janeiro já tem data e os primeiros nomes confirmados. O encontro será no dia 22 de maio de 2027, um sábado, a partir das 14h, com concentração na Avenida Presidente Vargas, na altura da Avenida Passos, no Centro, e caminhada até a Praça da Apoteose, onde um palco receberá mais de oito horas de louvor e adoração. O evento é gratuito e faz parte do calendário oficial da cidade.\\n\\nAs cinco primeiras participações musicais anunciadas são Thalles Roberto, Maria Marçal, Midian Lima, Paulo Neto e Samuel Eleotério — artistas de gerações e estilos diferentes da música cristã. O anúncio foi feito durante reunião do Conselho de Ministros do Rio de Janeiro (Comerj), organizador da Marcha, presidido pelo pastor Leandro Silva. Samuel Eleotério, destaque da edição deste ano, já confirmou que o público pode esperar muita alegria no retorno ao evento.\\n\\nSegundo o pastor Leandro Silva, a edição de 2026 reuniu mais de 300 mil pessoas nas ruas do Centro do Rio. Para 2027, a expectativa é de uma edição histórica, à altura de duas décadas de história, com ainda mais igrejas e famílias envolvidas. Novos anúncios da programação devem ser feitos nos próximos meses.',
    source_url: null,
    source_name: 'Portal Cantares',
    published_at: '2026-12-11T11:00:00.000Z',
    created_at: '2026-12-11T11:00:00.000Z',
  },
  {
    id: 'celebra-lauro-2026-gabriela-rocha-dia-evangelico',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Celebra Lauro reúne Gabriela Rocha e bandas locais hoje em Lauro de Freitas, em homenagem ao Dia do Evangélico',
    summary:
      'Lauro de Freitas (BA) realiza nesta quinta-feira (11) a segunda edição do Celebra Lauro, na Praça da Matriz, com Gabriela Rocha, Nengo Vieira e bandas locais, em homenagem ao Dia do Evangélico.',
    content:
      'A cidade de Lauro de Freitas, na Bahia, vive nesta quinta-feira, dia 11 de dezembro, uma noite de louvor e comunhão com a segunda edição do Celebra Lauro. O evento, promovido pela Prefeitura em homenagem ao Dia do Evangélico, celebrado em 30 de novembro, acontece na Praça João Tiago dos Santos, a Praça da Matriz, no Centro, e deve reunir fiéis, famílias e comunidades cristãs de toda a região.\\n\\nEntre as atrações confirmadas estão Gabriela Rocha, um dos maiores nomes da música gospel brasileira, além de Marcos Semeadores, Nengo Vieira, Walkíria Nunes e Lorena Souza. Bandas locais também terão espaço na programação para apresentar seus talentos e compartilhar mensagens de fé com o público.\\n\\nOrganizado pela Secretaria Municipal de Cultura, Lazer, Juventude e Esporte pelo segundo ano consecutivo, o Celebra Lauro quer transformar a praça em um grande espaço de celebração, unindo gerações em uma noite de oração, adoração, gratidão e renovação de propósitos.',
    source_url: null,
    source_name: 'Prefeitura de Lauro de Freitas',
    published_at: '2026-12-11T11:00:00.000Z',
    created_at: '2026-12-11T11:00:00.000Z',
  },
  {
    id: 'juristas-evangelicos-pedem-veto-pl-biblia',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Juristas evangélicos pedem veto ao projeto da Bíblia e alertam para riscos à liberdade religiosa',
    summary:
      'A Anajure e o Instituto Brasileiro de Direito e Religião pediram o veto integral ao PL 4.606/2019, que proíbe alterações no texto da Bíblia. Para as entidades, cabe às igrejas, e não ao Estado, zelar pelo texto sagrado. O presidente tem até 24 de dezembro para decidir.',
    content:
      'Duas entidades ligadas ao meio jurídico evangélico pediram o veto integral ao Projeto de Lei 4.606/2019, o projeto que proíbe alterações nos textos da Bíblia Sagrada e garante a livre pregação do seu conteúdo. A Associação Nacional de Juristas Evangélicos (Anajure) e o Instituto Brasileiro de Direito e Religião (IBDR) reconhecem a importância de preservar as Escrituras, mas alertam que a proposta pode ter o efeito contrário ao pretendido.\\n\\nO projeto, do deputado Pastor Sargento Isidório (Avante-BA), foi aprovado pelo Senado no dia 2 de dezembro e enviado à sanção presidencial no dia 4. Segundo o Senado, o presidente Lula tem até 24 de dezembro para sancionar ou vetar. Em nota técnica, a Anajure aponta problemas constitucionais: a expressão sobre manuscritos canônicos reconhecidos pelas igrejas cristãs exigiria que o Estado definisse quais igrejas são cristãs e quais manuscritos são válidos, com impacto sobre a autonomia das igrejas e o trabalho de tradução da Bíblia.\\n\\nO IBDR lembra ainda que os cânones são diferentes entre as tradições: a Bíblia protestante tem 66 livros, a católica, 73, e as ortodoxas têm particularidades próprias — o que poderia gerar conflitos na aplicação da lei. O diretor-presidente da Sociedade Bíblica do Brasil, reverendo Erní Walter Seibert, também ponderou que proteger o texto bíblico não é, necessariamente, uma atribuição do Estado. Se houver veto, o Congresso ainda poderá mantê-lo ou derrubá-lo.',
    source_url: null,
    source_name: 'Guiame',
    published_at: '2026-12-11T11:00:00.000Z',
    created_at: '2026-12-11T11:00:00.000Z',
  },
  {
    id: 'pastor-condenado-china-biblias-em-audio',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Pastor é condenado a seis anos e meio de prisão na China por distribuir Bíblias em áudio',
    summary:
      'O pastor Huang Yizi, da Igreja Fengwo, foi condenado a seis anos e seis meses de prisão na China por distribuir aparelhos de áudio com a Bíblia e suas pregações. Ele estava detido havia mais de 17 meses, e a organização China Aid classificou a sentença como perseguição religiosa.',
    content:
      'Um pastor chinês foi condenado a seis anos e seis meses de prisão por distribuir aparelhos de áudio com gravações da Bíblia e de suas pregações. A sentença de Huang Yizi, pastor da Igreja Fengwo, foi anunciada na terça-feira, dia 8, em audiência por videoconferência no Tribunal Popular do Condado de Pingyang, na província de Zhejiang. Familiares e outros cristãos foram impedidos de acompanhar a sessão presencialmente.\\n\\nHuang, de 52 anos, foi preso em junho de 2025, acusado de operações comerciais ilegais por entregar os aparelhos aos membros da igreja — embora, segundo fontes próximas ao caso, os aparelhos não fossem vendidos nem gerassem lucro. Antes da sentença, a filha do pastor pediu orações nas redes sociais: a família não pôde visitá-lo em mais de 17 meses de detenção e anseia pelo reencontro.\\n\\nO pastor já havia sido preso em 2015, depois de se manifestar contra uma campanha do governo que removeu cruzes de mais de mil igrejas em Zhejiang. Para Bob Fu, presidente da organização China Aid, a nova condenação é uma flagrante perseguição religiosa: pregar o Evangelho não é crime. O caso volta a chamar a atenção do mundo para a situação dos cristãos na China às vésperas do Natal — e pede a intercessão da Igreja.',
    source_url: null,
    source_name: 'Guiame',
    published_at: '2026-12-11T11:00:00.000Z',
    created_at: '2026-12-11T11:00:00.000Z',
  },
  {
    id: 'rosa-de-saron-premio-multishow-casa-gospel',
    church_id: '',
    church_name: 'Reino360',
    title:
      "Rosa de Saron vence o Prêmio Multishow 2026 na categoria Gospel do Ano com a música 'Casa'",
    summary:
      'A banda Rosa de Saron venceu o Prêmio Multishow 2026 na categoria Gospel do Ano com a canção Casa. O resultado foi anunciado na cerimônia de quarta-feira (9), no Rio de Janeiro, e confirmado na lista oficial de vencedores.',
    content:
      'A música cristã brasileira teve uma noite de destaque nesta quarta-feira, dia 9 de dezembro: a banda Rosa de Saron venceu o Prêmio Multishow 2026 na categoria Gospel do Ano com a canção Casa. A cerimônia, a 33ª edição da premiação, foi realizada no Rio de Janeiro, com apresentação de Tadeu Schmidt e Kenya Sade e transmissão pela TV Globo, pelo Multishow e pelo Globoplay.\\n\\nCasa disputou o troféu com outras cinco produções: Ah, Jesus / Coração Igual ao Teu, de Julliany Souza; Gratidão, de Thalles Roberto; Ídolos, de Eli Soares; Ovelha em Treinamento, de Isadora Pompeo; e Um Novo Dia, de Pregador Luo com Expressão Ativa e Cuca Beats. A vitória foi confirmada na lista oficial publicada pelo gshow e repercutida pela imprensa musical.\\n\\nFundado em 1988, em Campinas (SP), no movimento da Renovação Carismática Católica, o Rosa de Saron é formado por Bruno Faglioni, Eduardo Faro, Rogério Feltrin e Wellington Greve, o Grevão. Com 38 anos de estrada unindo rock e mensagem de fé, a banda leva o prêmio como mais um reconhecimento nacional da força da música gospel no país.',
    source_url: null,
    source_name: 'Pulsar Notícias',
    published_at: '2026-12-10T11:00:00.000Z',
    created_at: '2026-12-10T11:00:00.000Z',
  },
  {
    id: 'hosana-brasil-cancao-nova-75-mil-fieis',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Hosana Brasil começa hoje na Canção Nova e espera mais de 75 mil fiéis, com Padre Fábio de Melo e Rosa de Saron',
    summary:
      'A 22ª edição do acampamento Hosana Brasil começa nesta quinta-feira (10) na sede da Canção Nova, em Cachoeira Paulista (SP), com expectativa de mais de 75 mil participantes. O evento gratuito vai até domingo (13).',
    content:
      'Começa nesta quinta-feira, dia 10 de dezembro, a 22ª edição do Hosana Brasil, um dos maiores acampamentos católicos do país, realizado na sede da Comunidade Canção Nova, em Cachoeira Paulista, no interior de São Paulo. A expectativa dos organizadores é reunir mais de 75 mil fiéis ao longo de quatro dias de programação gratuita e aberta ao público.\\n\\nO tema deste ano é A força que vem do céu nos garante a vitória, inspirado na passagem de 1 Macabeus 3,19. A programação reúne missas, pregações, adoração ao Santíssimo, luau, shows e uma Cantata de Natal já na noite de abertura. Na sexta-feira (11), às 23h30, quem sobe ao palco é a banda Rosa de Saron.\\n\\nUm dos momentos mais aguardados é o retorno do Padre Fábio de Melo, que no ano passado cancelou sua participação por motivos de saúde. Desta vez, a pregação dele está marcada para o domingo (13), às 8h30, antes da missa de encerramento com o Padre Roger Luís. A sede da Canção Nova fica na Avenida João Paulo II, no bairro Alto da Bela Vista.',
    source_url: null,
    source_name: 'G1',
    published_at: '2026-12-10T11:00:00.000Z',
    created_at: '2026-12-10T11:00:00.000Z',
  },
  {
    id: 'reveillon-cuiaba-parque-das-aguas-gospel',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Réveillon da Família em Cuiabá terá noite cristã gratuita no Parque das Águas, com Lukas Agostinho e bênção do Padre Paulo Ricardo',
    summary:
      'A Prefeitura de Cuiabá divulgou a programação do Réveillon da Família 2027: festa gratuita no dia 31 de dezembro, no Parque das Águas, com música cristã, momento de oração à meia-noite e show de encerramento do cantor gospel Lukas Agostinho.',
    content:
      'Cuiabá vai virar o ano em clima de fé e família. A Prefeitura divulgou a programação do Réveillon da Família 2027, que acontece no dia 31 de dezembro, a partir das 18h, no Parque das Águas, com entrada gratuita. O formato cristão, voltado às famílias, repete a proposta da edição anterior, que reuniu cerca de 40 mil pessoas.\\n\\nA noite abre com talentos locais, como o Ministério Todo Louvor e o Ministério da IBPAZ. Às 20h20, o Padre Paulo Ricardo conduz uma bênção especial às famílias, seguida do show do cantor Rodrigo Ferreira, às 20h30. Às 22h20, o grupo Pagode Restaura assume o palco, e às 23h50 um pastor conduz um momento de reflexão e oração coletiva antes da contagem regressiva e da queima de fogos.\\n\\nDepois da virada, quem fecha a celebração é o cantor gospel Lukas Agostinho, com show da 0h10 à 1h40. Para receber o público, a avenida em frente ao parque será interditada e haverá reforço de segurança, brigadistas e ambulâncias.',
    source_url: null,
    source_name: 'Prefeitura de Cuiabá',
    published_at: '2026-12-10T11:00:00.000Z',
    created_at: '2026-12-10T11:00:00.000Z',
  },
  {
    id: 'esperanca-salvador-will-graham-35-mil',
    church_id: '',
    church_name: 'Reino360',
    title:
      'Esperança Salvador une 1.400 igrejas e reúne mais de 35 mil pessoas para ouvir o Evangelho com Will Graham',
    summary:
      'A campanha evangelística Esperança Salvador reuniu mais de 35 mil pessoas na capital baiana, com o apoio de mais de 1.400 igrejas. O evangelista Will Graham pregou sobre o amor de Jesus, e mais de 6 mil crianças participaram do FestiKids.',
    content:
      'Mais de 35 mil pessoas se reuniram em Salvador (BA) para a campanha evangelística Esperança Salvador, conduzida pelo evangelista Will Graham nos dias 13 e 14 de novembro, nas proximidades do Centro de Convenções da capital baiana. A notícia foi destaque nesta semana em veículos cristãos que repercutiram o balanço do evento.\\n\\nA mobilização contou com o apoio da Associação Evangelística Billy Graham (BGEA) e de mais de 1.400 igrejas de Salvador e região, que prepararam voluntários durante meses e organizaram 386 ônibus gratuitos para levar o público. Nas pregações, Will Graham falou do amor de Jesus, do sacrifício da cruz e do convite a voltar para Deus.\\n\\nA programação infantil FestiKids reuniu mais de 6 mil crianças, com louvor e ensino bíblico. A música ficou por conta de artistas como Charity Gayle, Jahaziel Band, Theo Rubia e Paulo César Baruk. Ao final das mensagens, conselheiros treinados oraram com quem respondeu ao apelo e encaminharam as pessoas às igrejas locais — um testemunho da força da unidade entre as igrejas.',
    source_url: null,
    source_name: 'Connect Christ',
    published_at: '2026-12-10T11:00:00.000Z',
    created_at: '2026-12-10T11:00:00.000Z',
  },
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
