import Link from 'next/link';
import LeadForm from '../components/LeadForm';
import VersiculoDoDia from '../components/VersiculoDoDia';
import VersePushSubscribe from '../components/VersePushSubscribe';
import AoVivoAgora from '../components/AoVivoAgora';
import CultoDestaque from '../components/CultoDestaque';
import AnunciosDestaque from '../components/AnunciosDestaque';
import { InstallAppCard } from '../components/InstallApp';
import RadioTvOnline from '../components/RadioTvOnline';
import RadioCapa from '../components/RadioCapa';
import MenuBlocos from '../components/MenuBlocos';
import UltimasNoticias from '../components/UltimasNoticias';
import { PLANS } from '../lib/types';
import {
  DEFAULT_YOUTUBE_MUSIC_URL,
  PREGACAO_DESTAQUE,
  RADIO_INTERNACIONAL_VIDEO_ID,
  RADIO_PROGRAMACAO_IDS,
  youtubeNocookieEmbedUrl,
} from '../lib/media';

// Links invisíveis sobre os 5 ícones pequenos da capa (fileira inferior).
// Desktop: a capa tem 8 ícones — os 5 primeiros são estes; no celular
// a capa é um recorte com só estes 5. As posições % estão em globals.css.
const COVER_LINKS = [
  { href: '/estudos', label: 'Estudos Bíblicos' },
  { href: '/tv', label: 'Mensagens e Vídeos' },
  { href: '/cursos', label: 'Cursos e Capacitação' },
  { href: '/eventos', label: 'Eventos e Agenda' },
  { href: '/oracao', label: 'Pedidos de Oração' },
];

const MODULES = [
  { title: 'Mural de avisos', text: 'Comunicados da igreja para todos os membros.' },
  { title: 'Chat', text: 'Chat da comunidade (grátis) e chat interno da igreja.' },
  { title: 'Membros e discipulado', text: 'Cadastro de membros, visitantes e acompanhamento.' },
  { title: 'Pedidos de oração', text: 'Pedidos públicos e privados, com acompanhamento pastoral.' },
  { title: 'Agenda e eventos', text: 'Cultos e eventos publicados na página da igreja.' },
  { title: 'Biblioteca de sermões', text: 'Pregações, estudos e mensagens guardadas.' },
  { title: 'Finanças', text: 'Dízimos e ofertas com totais e gráfico mensal.' },
  { title: 'IA pastoral', text: 'Assistente para preparar sermões, devocionais e estudos.' },
];

export default function Home() {
  // Rádio e TV online na página inicial (pedido do Waldir em
  // 2026-12-06, no lugar do Devocional do Dia — o devocional continua
  // sendo produzido todo dia para o TikTok, só saiu da página inicial).
  // A RÁDIO fica num cantinho da capa (onde era o devocional, em 16:9)
  // e a TV fica num cartão logo abaixo da capa. Os dois players
  // começam sozinhos, sem som (autoplay com som é bloqueado pelos
  // navegadores) e em loop; o som da rádio liga no primeiro toque no
  // portal e cada player tem o botão "Ouvir com som" (controle via
  // API do YouTube por postMessage — jsapi: true).
  // Rádio: o vídeo "LOUVORES GOSPEL 2026" (1h30 de louvores inteiros),
  // o mesmo da página /radio. TV: a pregação em destaque da /tv.
  const radioEmbed = youtubeNocookieEmbedUrl(DEFAULT_YOUTUBE_MUSIC_URL, {
    autoplay: true,
    mute: true,
    loop: true,
    jsapi: true,
    playlistIds: [RADIO_INTERNACIONAL_VIDEO_ID],
  });
  const tvEmbed = youtubeNocookieEmbedUrl(PREGACAO_DESTAQUE.media_url, {
    autoplay: true,
    mute: true,
    loop: true,
    jsapi: true,
  });

  return (
    <>
      {/* Capa responsiva: no celular usa o recorte vertical (capa-mobile.jpg),
          que mantém título, cruz e textos legíveis sem esticar; no computador
          usa a capa larga original. Os 5 ícones pequenos da fileira inferior
          da capa são clicáveis (links transparentes sobre a imagem). */}
      <div className="cover-wrap">
        <picture>
          <source media="(max-width: 768px)" srcSet="/capa-mobile.jpg" />
          <img
            className="hero-cover"
            src="/capa.jpg"
            alt="Reino360 — Ecossistema Cristão: unindo igrejas e famílias através do amor de Cristo"
            width={1672}
            height={941}
          />
        </picture>
        {COVER_LINKS.map((l, i) => (
          <Link
            key={l.href}
            className={`cover-link cover-link-${i + 1}`}
            href={l.href}
            aria-label={l.label}
          />
        ))}
        {/* Rádio Online no cantinho da capa, onde ficava o Devocional
            do Dia (pedido do Waldir em 2026-12-06): quem abre o portal
            já vê a rádio na capa, tocando sem som; o som liga no
            primeiro toque. */}
        {radioEmbed && (
          <RadioCapa
            radioEmbedUrl={radioEmbed}
            radioVideoIds={RADIO_PROGRAMACAO_IDS}
          />
        )}
      </div>

      {/* Menu em blocos logo abaixo da capa (pedido do Waldir em
          2026-12-06): quem abre o portal vê a capa na hora e encontra
          os blocos do menu em seguida, fininhos. */}
      <MenuBlocos />

      {/* Cartão de instalar o aplicativo logo abaixo do menu
          (pedido do Waldir em 2026-12-06: o botão de instalar sai
          de cima e fica embaixo, visível). */}
      <InstallAppCard />

      {/* Últimas notícias logo no início do portal (pedido do Waldir
          em 2026-12-07: ele não localizava as notícias; agora as 3
          mais recentes aparecem na página principal). */}
      <UltimasNoticias />

      <section className="hero">
        <h1>Igrejas conectadas. Vidas transformadas.</h1>
        <p className="lead">
          Conectando pessoas, fortalecendo igrejas e expandindo o Reino de Deus.
        </p>
        <p>
          <Link className="btn" href="/cadastrar-igreja">Criar a página da minha igreja</Link>{' '}
          <Link className="btn secondary" href="/igrejas">Ver as igrejas</Link>
        </p>
        <p className="muted">
          Visitante é grátis: passeie pelo portal e entre no chat da comunidade.
          A igreja paga para criar sua página.
        </p>
      </section>

      {tvEmbed && <RadioTvOnline tvEmbedUrl={tvEmbed} />}

      <CultoDestaque />

      {/* Banner do livro do Waldir (pedido dele em 2026-12-12): botão
          grande e clicável na página inicial, levando para /livro. */}
      <Link className="livro-banner" href="/livro" aria-label="Comprar o livro A Guerra Que o Mundo Não Viu">
        <img src="/livro-a-guerra-que-o-mundo-nao-viu.jpg" alt="Capa do livro A Guerra Que o Mundo Não Viu" width={110} height={165} />
        <span className="livro-banner-texto">
          <strong>A Guerra Que o Mundo Não Viu</strong>
          <span>O desafio está lançado. É vencer ou vencer! — W. Lenz</span>
          <span className="price">R$ 39,90</span>
        </span>
        <span className="livro-banner-botao">COMPRE AQUI</span>
      </Link>

      {/* Vídeo tutorial: os 6 clipes de 10 segundos montados em 1 minuto,
          com os apresentadores falando. Arquivo local em public/. */}
      <section className="tutorial-video" aria-label="Como usar o Reino360">
        <div className="tutorial-video-video">
          <div className="video-wrap-vertical">
            <video
              src="/video-tutorial-como-usar-reino360.mp4"
              controls
              preload="metadata"
              playsInline
              title="Como usar o Reino360 — vídeo tutorial de 1 minuto"
            />
          </div>
        </div>
        <div className="tutorial-video-texto">
          <h2>▶ Como usar o Reino360</h2>
          <p>
            Aprenda a usar o portal em 1 minuto: TV, rádio, estudos,
            produtos, notícias e como a sua igreja cria a página dela.
          </p>
        </div>
      </section>

      {/* Destaque principal ocupado pelo livro do Waldir enquanto nenhum
          anúncio pago foi vendido (decisão dele em 2026-12-12). Quando um
          anunciante comprar o destaque, trocar imagem/título/link aqui.
          Os 2 cartões menores continuam à venda (R$ 199/mês). */}
      <AnunciosDestaque
        destaque={{
          imagem: '/anuncio-livro-destaque.jpg',
          titulo: 'A Guerra Que o Mundo Não Viu — compre aqui',
          link: '/livro',
        }}
      />

      <AoVivoAgora />

      <section className="media-cards" aria-label="TV e Rádio online">
        <Link className="media-card" href="/tv">
          <span className="media-icon" aria-hidden="true">▶</span>
          <h2>TV Online</h2>
          <p>Assista aos cultos e às pregações ao vivo e gravados, direto no portal.</p>
          <span className="btn">Assistir ao vivo</span>
        </Link>
        <Link className="media-card" href="/radio">
          <span className="media-icon" aria-hidden="true">♪</span>
          <h2>Rádio Online</h2>
          <p>Louvores, devocionais e programas ao vivo e gravados, com playlist de louvor do Spotify.</p>
          <span className="btn">Ouvir agora</span>
        </Link>
        <Link className="media-card" href="/produtos">
          <span className="media-icon" aria-hidden="true">✦</span>
          <h2>Produtos</h2>
          <p>Camisetas evangélicas, moda feminina e masculina, livros, Bíblias e artigos indicados pelo portal.</p>
          <span className="btn">Ver os produtos</span>
        </Link>
        <Link className="media-card" href="/aconselhamento">
          <span className="media-icon" aria-hidden="true">✝</span>
          <h2>Aconselhamento Pastoral</h2>
          <p>Conversa gratuita e confidencial com pastores da igreja que você escolher — só ela vê o seu pedido.</p>
          <span className="btn">Pedir aconselhamento</span>
        </Link>
        <Link className="media-card" href="/livro">
          <img className="media-livro-capa" src="/livro-a-guerra-que-o-mundo-nao-viu.jpg" alt="Capa do livro A Guerra Que o Mundo Não Viu" width={120} height={180} />
          <h2>Livro — A Guerra Que o Mundo Não Viu</h2>
          <p>De W. Lenz, pastor do portal. Uma ferramenta para fortalecer a sua fé e aprofundar a sua intimidade com Deus.</p>
          <p className="price">R$ 39,90</p>
          <span className="btn">Comprar o livro</span>
        </Link>
        <Link className="media-card" href="/noticias">
          <span className="media-icon" aria-hidden="true">📰</span>
          <h2>Notícias</h2>
          <p>Notícias das igrejas do portal, publicadas por cada igreja no painel dela.</p>
          <span className="btn">Ler as notícias</span>
        </Link>
      </section>
      <p className="muted">
        Também temos o <Link href="/podcast">Podcast Reino360</Link> — episódios
        em áudio e vídeo, e um estúdio para gravar o seu.
      </p>

      <VersiculoDoDia />

      <VersePushSubscribe />

      <h2>O ecossistema</h2>
      <div className="grid">
        {MODULES.map((m) => (
          <div className="card" key={m.title}>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
          </div>
        ))}
      </div>

      <h2>Planos para a igreja</h2>
      <p>Não há plano grátis para igrejas. O visitante não paga nada.</p>
      <div className="grid">
        {(['pro', 'master'] as const).map((key) => (
          <div className="card" key={key}>
            <h3>{PLANS[key].name}</h3>
            <p className="price">{PLANS[key].price}</p>
            <p>{PLANS[key].blurb}</p>
            <ul>
              {PLANS[key].features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <Link className="btn" href="/cadastrar-igreja">Assinar {PLANS[key].name}</Link>
          </div>
        ))}
      </div>

      <LeadForm />

      <p className="muted">
        PENDENTE (para depois): alguns estudos bíblicos serão pagos e produtos
        terão custo para o visitante. A cobrança ainda não está implementada.
      </p>
    </>
  );
}
