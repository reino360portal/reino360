import { listAllPublicNews } from '../../lib/churches';
import { NOTICIAS_PORTAL } from '../../lib/noticias-portal';
import NoticiasLista from '../../components/NoticiasLista';

// Notícias: a redação do portal publica as notícias do Reino360 e as
// igrejas publicam as delas no painel (aba Notícias); os visitantes leem
// tudo aqui, da mais recente para a mais antiga. A busca é no servidor;
// a moldura da página é do componente cliente NoticiasLista (idioma do
// portal); os textos das notícias ficam no idioma original.
export default async function NoticiasPage() {
  const dasIgrejas = await listAllPublicNews();
  const news = [...NOTICIAS_PORTAL, ...dasIgrejas].sort((a, b) =>
    b.published_at.localeCompare(a.published_at),
  );
  return (
    <NoticiasLista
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
