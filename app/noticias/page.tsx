import Link from 'next/link';
import { listAllPublicNews } from '../../lib/churches';

// Notícias: as igrejas publicam no painel (aba Notícias) e os visitantes
// leem aqui. A página começa sem notícias — o conteúdo vem do painel,
// nenhuma notícia é inventada no código.
export default async function NoticiasPage() {
  const news = await listAllPublicNews();
  return (
    <>
      <h1>Notícias</h1>
      <p className="lead">
        Notícias das igrejas do portal. Para publicar uma notícia, a igreja
        usa a aba Notícias no painel dela.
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
