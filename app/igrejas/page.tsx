import Link from 'next/link';
import { listChurches } from '../../lib/churches';
import { loadLiveTvChannels } from '../../lib/media';
import { PLANS } from '../../lib/types';

export default async function IgrejasPage() {
  const churches = await listChurches();
  const lives = await loadLiveTvChannels();
  const liveByChurchId = new Map(
    lives.filter((l) => l.channel.church_id).map((l) => [l.channel.church_id as string, l]),
  );
  return (
    <>
      <h1>Diretório de igrejas</h1>
      <p>Visite a página pública de cada igreja, veja cultos e eventos.</p>
      {churches.length === 0 ? (
        <p className="notice">
          Nenhuma igreja cadastrada ainda. Seja a primeira:{' '}
          <Link href="/cadastrar-igreja">criar a página da minha igreja</Link>.
        </p>
      ) : (
        <div className="grid">
          {churches.map((c) => (
            <div className="card" key={c.id}>
              <h3>
                {c.name}{' '}
                {liveByChurchId.has(c.id) && (
                  <span className="live-badge">● AO VIVO</span>
                )}
              </h3>
              <p>{[c.city, c.state].filter(Boolean).join(' — ')}</p>
              <p className="muted">Plano {PLANS[c.plan].name}</p>
              <Link className="btn" href={`/igrejas/${c.slug}`}>Ver página</Link>{' '}
              {liveByChurchId.has(c.id) && (
                <Link className="btn secondary" href={`/tv?igreja=${c.slug}`}>
                  Assistir ao vivo
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
