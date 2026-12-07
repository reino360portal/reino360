import Link from 'next/link';
import { listAllPublicNews } from '../../lib/churches';
import { NOTICIAS_PORTAL } from '../../lib/noticias-portal';

// Notícias: a redação do portal publica as notícias do Reino360 e as
// igrejas publicam as delas no painel (aba Notícias); os visitantes leem
// tudo aqui, da mais recente para a mais antiga.
export default async function NoticiasPage() {
  const dasIgrejas = await listAllPublicNews();
  const news = [...NOTICIAS_PORTAL, ...dasIgrejas].sort((a, b) =>
    b.published_at.localeCompare(a.published_at),
  );
  return (
    <>
      <h1>Notícias</h1>
      <p className="lead">
        Notícias do portal Reino360 e das igrejas. Para publicar uma notícia,
        a igreja usa a aba Notícias no painel dela.
      </p>
      {news.length === 0 ? (
        <p className="notice">Nenhuma notícia publicada ainda.</p>
      ) : (
        <div className="grid">
          {news.map((n) => (
            <div className="card" key={n.id}>
              <h3>
                <Link href={`/noticias/${n.id}`}>{n.title}</Link>
              </h3>
              <p className="muted">
                {new Date(n.published_at).toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                })}
                {n.church_name ? ` — ${n.church_name}` : ''}
              </p>
              {n.summary && <p>{n.summary}</p>}
              <p>
                <Link className="btn" href={`/noticias/${n.id}`}>
                  Ler notícia completa
                </Link>
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
