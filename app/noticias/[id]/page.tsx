import { notFound } from 'next/navigation';
import { getPublicNewsById } from '../../../lib/churches';
import { getNoticiaPortal } from '../../../lib/noticias-portal';
import NoticiaDetalhe from '../../../components/NoticiaDetalhe';

// Detalhe da notícia: mostra o texto completo na própria página. Vale
// tanto pras notícias do portal (lib/noticias-portal) quanto pras das
// igrejas (banco). Se houver link de fonte, mostra o botão "Ler na fonte";
// notícia do portal mostra o nome da fonte. A busca é no servidor; a
// moldura é do componente cliente NoticiaDetalhe (idioma do portal) e o
// conteúdo da notícia fica no idioma original.
export default async function NoticiaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doPortal = getNoticiaPortal(id);
  const item = doPortal ?? (await getPublicNewsById(id));
  if (!item) notFound();
  return (
    <NoticiaDetalhe
      item={{
        title: item.title,
        summary: item.summary,
        content: item.content,
        published_at: item.published_at,
        church_name: item.church_name,
        source_url: item.source_url,
        source_name: doPortal?.source_name ?? null,
      }}
    />
  );
}
