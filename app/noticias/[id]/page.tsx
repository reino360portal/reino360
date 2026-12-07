import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPublicNewsById } from '../../../lib/churches';
import { getNoticiaPortal } from '../../../lib/noticias-portal';

// Detalhe da notícia: mostra o texto completo na própria página. Vale
// tanto pras notícias do portal (lib/noticias-portal) quanto pras das
// igrejas (banco). Se houver link de fonte, mostra o botão "Ler na fonte";
// notícia do portal mostra o nome da fonte.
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
    <>
      <p className="muted">
        <Link href="/noticias">← Todas as notícias</Link>
      </p>
      <h1>{item.title}</h1>
      <p className="muted">
        {new Date(item.published_at).toLocaleDateString('pt-BR', {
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
            Ler na fonte
          </a>
        </p>
      )}
      {doPortal?.source_name && (
        <p className="muted">Fonte: {doPortal.source_name}</p>
      )}
    </>
  );
}
