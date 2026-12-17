'use client';

import Link from 'next/link';
import { useLang } from '../lib/i18n';
import type { NoticiaResumo } from './UltimasNoticiasLista';

// Moldura da página /noticias (cliente): título, introdução, estado
// vazio e os cartões. Os textos das notícias são conteúdo e ficam no
// idioma em que foram publicados.
export default function NoticiasLista({ news }: { news: NoticiaResumo[] }) {
  const { lang, t } = useLang();
  const locale = lang === 'en' ? 'en-US' : 'pt-BR';
  return (
    <>
      <h1>{t('noticias.titulo')}</h1>
      <p className="lead">{t('noticias.lead')}</p>
      {news.length === 0 ? (
        <p className="notice">{t('noticias.nenhuma')}</p>
      ) : (
        <div className="grid">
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
      )}
    </>
  );
}
