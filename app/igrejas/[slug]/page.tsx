import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getChurchBySlug, listPublicEvents } from '../../../lib/churches';
import { loadChannel } from '../../../lib/media';
import VersiculoDoDia from '../../../components/VersiculoDoDia';

export default async function ChurchPublicPage({ params }: { params: { slug: string } }) {
  const church = await getChurchBySlug(params.slug);
  if (!church) notFound();
  const events = await listPublicEvents(church.id);
  const tvChannel = await loadChannel('tv', church.id);

  return (
    <>
      <h1>
        {church.name}{' '}
        {(church.tipo ?? 'igreja') === 'associacao' && (
          <span className="tipo-badge">ASSOCIAÇÃO</span>
        )}{' '}
        {tvChannel?.is_live && <span className="live-badge">● AO VIVO</span>}
      </h1>
      <p>{[church.address, church.city, church.state].filter(Boolean).join(' — ')}</p>
      {church.description && <p>{church.description}</p>}
      {tvChannel?.is_live && (
        <p>
          <Link className="btn" href={`/tv?igreja=${church.slug}`}>
            Assistir ao culto ao vivo
          </Link>
        </p>
      )}
      <VersiculoDoDia />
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
        Esta é a página pública {(church.tipo ?? 'igreja') === 'associacao' ? 'desta associação' : 'da igreja'} dentro do portal Reino360.
      </p>
    </>
  );
}
