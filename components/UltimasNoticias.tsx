import { listAllPublicNews } from '../lib/churches';
import { NOTICIAS_PORTAL } from '../lib/noticias-portal';
import UltimasNoticiasLista from './UltimasNoticiasLista';

// Últimas notícias no início da página principal: as 3 mais recentes
// (do portal e das igrejas), com link pra notícia completa e pra página
// de notícias. Some sozinho se não houver nenhuma notícia. A busca é no
// servidor; a moldura (título, botões, datas) é do componente cliente
// UltimasNoticiasLista, que segue o idioma escolhido no portal.
export default async function UltimasNoticias() {
  const dasIgrejas = await listAllPublicNews();
  const news = [...NOTICIAS_PORTAL, ...dasIgrejas]
    .sort((a, b) => b.published_at.localeCompare(a.published_at))
    .slice(0, 3);
  if (news.length === 0) return null;
  return (
    <UltimasNoticiasLista
      news={news.map((n) => ({
        id: n.id,
        title: n.title,
        summary: n.summary,
        published_at: n.published_at,
        church_name: n.church_name,
      }))}
    />
  );
}
