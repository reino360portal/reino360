import Link from 'next/link';
import { listAllPublicNews } from '../lib/churches';
import { NOTICIAS_PORTAL } from '../lib/noticias-portal';
import FaixaParceiros from './FaixaParceiros';

// Últimas notícias no início da página principal: as 3 mais recentes
// (do portal e das igrejas), com link pra notícia completa e pra página
// de notícias. Some sozinho se não houver nenhuma notícia.
export default async function UltimasNoticias() {
  const dasIgrejas = await listAllPublicNews();
  const news = [...NOTICIAS_PORTAL, ...dasIgrejas]
    .sort((a, b) => b.published_at.localeCompare(a.published_at))
    .slice(0, 3);
  if (news.length === 0) return null;
  return (
    <section aria-label="Últimas notícias" style={{ margin: '2px 0 6px' }}>
      <h2 style={{ margin: '0 0 8px' }}>📰 Últimas Notícias</h2>
      {/* Faixa de lojas parceiras logo abaixo do título das notícias
          (pedido do Waldir em 2026-12-07: no lugar que ele marcou no
          print — a pessoa vê a faixa, clica ou continua pras notícias). */}
      <FaixaParceiros />
      <div className="grid" style={{ marginTop: 8 }}>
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
      <p style={{ marginTop: 10 }}>
        <Link className="btn" href="/noticias">
          Ver todas as notícias
        </Link>
      </p>
    </section>
  );
}
