'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import LeadForm from './LeadForm';
import VersiculoDoDia from './VersiculoDoDia';
import VersePushSubscribe from './VersePushSubscribe';
import AoVivoAgora from './AoVivoAgora';
import CultoDestaque from './CultoDestaque';
import AnunciosDestaque from './AnunciosDestaque';
import { InstallAppCard } from './InstallApp';
import RadioTvOnline from './RadioTvOnline';
import RadioCapa from './RadioCapa';
import MenuBlocos from './MenuBlocos';
import { PLANS } from '../lib/types';
import { useLang } from '../lib/i18n';

// Conteúdo da página inicial (cliente, segue o idioma do portal —
// Fase 2 da versão em inglês, 2026-12-17). O componente de servidor
// app/page.tsx só busca a URL da TV e injeta as Últimas Notícias
// (componente de servidor) na posição certa da página.

// Links invisíveis sobre os 5 ícones pequenos da capa (fileira inferior).
// Desktop: a capa tem 8 ícones — os 5 primeiros são estes; no celular
// a capa é um recorte com só estes 5. As posições % estão em globals.css.
const COVER_LINKS = [
  { href: '/estudos', key: 'capa.estudos' },
  { href: '/tv', key: 'capa.mensagens' },
  { href: '/cursos', key: 'capa.cursos' },
  { href: '/eventos', key: 'capa.eventos' },
  { href: '/oracao', key: 'capa.oracao' },
];

const MODULE_KEYS = [
  'mural',
  'chat',
  'membros',
  'oracao',
  'agenda',
  'sermoes',
  'financas',
  'ia',
] as const;

export default function HomePrincipal({
  tvVideoUrl,
  ultimasNoticias,
}: {
  tvVideoUrl?: string | null;
  ultimasNoticias: ReactNode;
}) {
  const { lang, t } = useLang();
  const en = lang === 'en';

  return (
    <>
      {/* Capa responsiva: no celular usa o recorte vertical (capa-mobile.jpg),
          que mantém título, cruz e textos legíveis sem esticar; no computador
          usa a capa larga original. Os 5 ícones pequenos da fileira inferior
          da capa são clicáveis (links transparentes sobre a imagem). */}
      <div className="cover-wrap">
        <picture>
          <source media="(max-width: 768px)" srcSet={en ? '/capa-mobile-en.jpg' : '/capa-mobile.jpg'} />
          <img
            className="hero-cover"
            src={en ? '/capa-en.jpg' : '/capa.jpg'}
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
            aria-label={t(l.key)}
          />
        ))}
        {/* Rádio Online no cantinho da capa, onde ficava o Devocional
            do Dia (pedido do Waldir em 2026-12-06). */}
        <RadioCapa />
      </div>

      {/* Menu em blocos logo abaixo da capa (pedido do Waldir em 2026-12-06). */}
      <MenuBlocos />

      {/* Cartão de instalar o aplicativo logo abaixo do menu. */}
      <InstallAppCard />

      {/* Últimas notícias logo no início do portal (componente de servidor). */}
      {ultimasNoticias}

      <section className="hero">
        <h1>{t('home.heroTitulo')}</h1>
        <p className="lead">{t('home.heroLead')}</p>
        <p>
          <Link className="btn" href="/cadastrar-igreja">{t('home.criarPagina')}</Link>{' '}
          <Link className="btn secondary" href="/igrejas">{t('home.verIgrejas')}</Link>
        </p>
        <p className="muted">{t('home.visitanteGratis')}</p>
      </section>

      {tvVideoUrl && <RadioTvOnline tvVideoUrl={tvVideoUrl} />}

      <CultoDestaque />

      {/* Banner do livro do Waldir (pedido dele em 2026-12-12). */}
      <Link className="livro-banner" href="/livro" aria-label={t('home.livroAlt')}>
        <img src="/livro-a-guerra-que-o-mundo-nao-viu.jpg" alt="Capa do livro A Guerra Que o Mundo Não Viu" width={110} height={165} />
        <span className="livro-banner-texto">
          <strong>A Guerra Que o Mundo Não Viu</strong>
          <span>{t('home.livroSlogan')}</span>
          <span className="price">R$ 39,90</span>
        </span>
        <span className="livro-banner-botao">{t('home.compreAqui')}</span>
      </Link>

      {/* Vídeo de apresentação do portal, com o próprio Waldir
          (substituído a pedido dele em 2026-12-14). Arquivo local em public/.
          No modo EN entra o anúncio em inglês que ele gerou e mandou
          colocar no site americano (2026-12-18): o vídeo em português
          não roda no site americano. */}
      <section className="tutorial-video" aria-label={t('home.conheca')}>
        <div className="tutorial-video-video">
          <div className="video-wrap-vertical">
            <video
              src={en ? '/anuncio-radio-en.mp4' : '/video-apresentacao-reino360.mp4'}
              controls
              preload="metadata"
              playsInline
              title={t('home.conheca')}
            />
          </div>
        </div>
        <div className="tutorial-video-texto">
          <h2>{t('home.conheca')}</h2>
          <p>{t('home.conhecaTexto')}</p>
        </div>
      </section>

      {/* Destaque principal ocupado pelo livro do Waldir enquanto nenhum
          anúncio pago foi vendido (decisão dele em 2026-12-12). */}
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
          <h2>{t('home.tvTitulo')}</h2>
          <p>{t('home.tvTexto')}</p>
          <span className="btn">{t('home.assistirAoVivo')}</span>
        </Link>
        <Link className="media-card" href="/radio">
          <span className="media-icon" aria-hidden="true">♪</span>
          <h2>{t('home.radioTitulo')}</h2>
          <p>{t('home.radioTexto')}</p>
          <span className="btn">{t('home.ouvirAgora')}</span>
        </Link>
        <Link className="media-card" href="/produtos">
          <span className="media-icon" aria-hidden="true">✦</span>
          <h2>{t('home.produtosTitulo')}</h2>
          <p>{t('home.produtosTexto')}</p>
          <span className="btn">{t('home.verProdutos')}</span>
        </Link>
        <Link className="media-card" href="/aconselhamento">
          <span className="media-icon" aria-hidden="true">✝</span>
          <h2>{t('home.aconsTitulo')}</h2>
          <p>{t('home.aconsTexto')}</p>
          <span className="btn">{t('home.pedirAcons')}</span>
        </Link>
        <Link className="media-card" href="/livro">
          <img className="media-livro-capa" src="/livro-a-guerra-que-o-mundo-nao-viu.jpg" alt="Capa do livro A Guerra Que o Mundo Não Viu" width={120} height={180} />
          <h2>{t('home.livroTitulo')}</h2>
          <p>{t('home.livroTexto')}</p>
          <p className="price">R$ 39,90</p>
          <span className="btn">{t('home.comprarLivro')}</span>
        </Link>
        <Link className="media-card" href="/noticias">
          <span className="media-icon" aria-hidden="true">📰</span>
          <h2>{t('home.noticiasTitulo')}</h2>
          <p>{t('home.noticiasTexto')}</p>
          <span className="btn">{t('home.lerNoticias')}</span>
        </Link>
      </section>
      <p className="muted">
        {t('home.podcastNotaAntes')}<Link href="/podcast">Podcast Reino360</Link>{t('home.podcastNotaDepois')}
      </p>

      <VersiculoDoDia />

      <VersePushSubscribe />

      <h2>{t('home.ecossistema')}</h2>
      <div className="grid">
        {MODULE_KEYS.map((k) => (
          <div className="card" key={k}>
            <h3>{t(`home.mod.${k}.t`)}</h3>
            <p>{t(`home.mod.${k}.x`)}</p>
          </div>
        ))}
      </div>

      <h2>{t('home.planosTitulo')}</h2>
      <p>{t('home.planosNota')}</p>
      <div className="grid">
        {(['pro', 'master'] as const).map((key) => (
          <div className="card" key={key}>
            <h3>{PLANS[key].name}</h3>
            <p className="price">{en ? PLANS[key].price_en : PLANS[key].price}</p>
            <p>{en ? PLANS[key].blurb_en : PLANS[key].blurb}</p>
            <ul>
              {(en ? PLANS[key].features_en : PLANS[key].features).map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <Link className="btn" href="/cadastrar-igreja">{t('home.assinar').replace('{plano}', PLANS[key].name)}</Link>
          </div>
        ))}
      </div>

      <LeadForm />

      <p className="muted">{t('home.pendente')}</p>
    </>
  );
}
