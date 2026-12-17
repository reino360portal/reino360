'use client';

import Link from 'next/link';
import FaixaParceiros from './FaixaParceiros';
import { useLang } from '../lib/i18n';

// Parte visual (cliente) das Últimas Notícias da capa: título, faixa de
// parceiros e os cartões. Os dados vêm do componente de servidor
// UltimasNoticias; os textos dos cartões são das notícias (conteúdo,
// ficam no idioma original) e a moldura usa o idioma escolhido.
export interface NoticiaResumo {
  id: string;
  title: string;
  summary?: string | null;
  published_at: string;
  church_name?: string | null;
}

export default function UltimasNoticiasLista({ news }: { news: NoticiaResumo[] }) {
  const { lang, t } = useLang();
  const locale = lang === 'en' ? 'en-US' : 'pt-BR';
  return (
    <section aria-label={t('home.ultimasNoticias')} style={{ margin: '2px 0 6px' }}>
      <h2 style={{ margin: '0 0 8px' }}>📰 {t('home.ultimasNoticias')}</h2>
      <FaixaParceiros />
      <div className="grid" style={{ marginTop: 8 }}>
        {news.map((n) => (
          <div className="card" key={n.id}>
            <h3>
              <Link href={`/noticias/${n.id}`}>{n.title}</Link>
            </h3>
            <p className="muted">
              {new Date(n.published_at).toLocaleDateString(locale, {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
              })}
              {n.church_name ? ` — ${n.church_name}` : ''}
            </p>
            {n.summary && <p>{n.summary}</p>}
            <p>
              <Link className="btn" href={`/noticias/${n.id}`}>
                {t('noticias.lerCompleta')}
              </Link>
            </p>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 10 }}>
        <Link className="btn" href="/noticias">
          {t('noticias.verTodas')}
        </Link>
      </p>
    </section>
  );
}
