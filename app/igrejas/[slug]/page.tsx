import { notFound } from 'next/navigation';
import { getChurchBySlug, listPublicEvents } from '../../../lib/churches';

export default async function ChurchPublicPage({ params }: { params: { slug: string } }) {
  const church = await getChurchBySlug(params.slug);
  if (!church) notFound();
  const events = await listPublicEvents(church.id);

  return (
    <>
      <h1>{church.name}</h1>
      <p>{[church.address, church.city, church.state].filter(Boolean).join(' — ')}</p>
      {church.description && <p>{church.description}</p>}
      <h2>Eventos</h2>
      {events.length === 0 ? (
        <p className="muted">Nenhum evento público no momento.</p>
      ) : (
        <div className="grid">
          {events.map((e) => (
            <div className="card" key={e.id}>
              <h3>{e.title}</h3>
              <p>{new Date(e.starts_at).toLocaleString('pt-BR')}</p>
              {e.location && <p>{e.location}</p>}
              {e.description && <p>{e.description}</p>}
            </div>
          ))}
        </div>
      )}
      <p className="muted">
        Esta é a página pública da igreja dentro do portal Reino360.
      </p>
    </>
  );
}
