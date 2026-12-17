'use client';

import Link from 'next/link';
import { useLang } from '../lib/i18n';

// Moldura da página de uma notícia (cliente): voltar, data, botões e
// fonte. Título, resumo e texto são o conteúdo da notícia e ficam no
// idioma original.
export interface NoticiaCompleta {
  title: string;
  summary?: string | null;
  content?: string | null;
  published_at: string;
  church_name?: string | null;
  source_url?: string | null;
  source_name?: string | null;
}

export default function NoticiaDetalhe({ item }: { item: NoticiaCompleta }) {
  const { lang, t } = useLang();
  const locale = lang === 'en' ? 'en-US' : 'pt-BR';
  return (
    <>
      <p className="muted">
        <Link href="/noticias">{t('noticias.todas')}</Link>
      </p>
      <h1>{item.title}</h1>
      <p className="muted">
        {new Date(item.published_at).toLocaleDateString(locale, {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
        })}
        {item.church_name ? ` — ${item.church_name}` : ''}
      </p>
      {item.summary && <p className="lead">{item.summary}</p>}
      {item.content && (
        <p style={{ whiteSpace: 'pre-wrap' }}>{item.content}</p>
      )}
      {item.source_url && (
        <p>
          <a
            className="btn"
            href={item.source_url}
            target="_blank"
            rel="noreferrer"
          >
            {t('noticias.lerFonte')}
          </a>
        </p>
      )}
      {item.source_name && (
        <p className="muted">{t('noticias.fonte')} {item.source_name}</p>
      )}
    </>
  );
}
