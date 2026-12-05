import Link from 'next/link';
import { listAllPublicEvents } from '../../lib/churches';

// Eventos e Agenda: próximos eventos públicos cadastrados pelas igrejas
// no painel (aba Eventos). A leitura pública já é permitida pela política
// RLS "public read public events" do schema.sql.
export default async function EventosPage() {
  const events = await listAllPublicEvents();
  return (
    <>
      <h1>Eventos e Agenda</h1>
      <p className="lead">
        Próximos cultos e eventos das igrejas do portal. Para cadastrar um
        evento, a igreja usa a aba Eventos no painel dela.
      </p>
      {events.length === 0 ? (
        <p className="notice">
          Nenhum evento marcado por enquanto. Volte em breve — ou veja as{' '}
          <Link href="/igrejas">igrejas do portal</Link> e acompanhe a
          programação de cada uma.
        </p>
      ) : (
        <div className="grid">
          {events.map((ev) => (
            <div className="card" key={ev.id}>
              <h3>{ev.title}</h3>
              <p className="price" style={{ fontSize: '1.1rem' }}>
                {new Date(ev.starts_at).toLocaleString('pt-BR', {
                  weekday: 'long',
                  day: '2-digit',
                  month: 'long',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
              {ev.church_name && <p>{ev.church_name}</p>}
              {ev.location && <p className="muted">{ev.location}</p>}
              {ev.description && <p>{ev.description}</p>}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
