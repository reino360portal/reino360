import Link from 'next/link';
import LeadForm from '../components/LeadForm';
import VersiculoDoDia from '../components/VersiculoDoDia';
import VersePushSubscribe from '../components/VersePushSubscribe';
import AoVivoAgora from '../components/AoVivoAgora';
import { PLANS } from '../lib/types';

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
  return (
    <>
      {/* Capa responsiva: no celular usa o recorte vertical (capa-mobile.jpg),
          que mantém título, cruz e textos legíveis sem esticar; no computador
          usa a capa larga original. */}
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

      {/* Botões reais das funções da capa (os nomes na imagem da capa não
          são clicáveis — estes levam para as páginas funcionais). */}
      <nav className="cover-links" aria-label="Funções do portal">
        <Link className="btn" href="/estudos">Estudos Bíblicos</Link>
        <Link className="btn" href="/tv">Mensagens e Vídeos</Link>
        <Link className="btn" href="/cursos">Cursos e Capacitação</Link>
        <Link className="btn" href="/eventos">Eventos e Agenda</Link>
        <Link className="btn" href="/oracao">Pedidos de Oração</Link>
      </nav>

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
