import Link from 'next/link';
import { listChurches } from '../../lib/churches';
import { loadLiveTvChannels } from '../../lib/media';
import { PLANS } from '../../lib/types';

export default async function IgrejasPage({
  searchParams,
}: {
  searchParams?: { tipo?: string };
}) {
  const all = await listChurches();
  const filtro = searchParams?.tipo === 'associacao' ? 'associacao' : searchParams?.tipo === 'igreja' ? 'igreja' : 'todas';
  const churches = all.filter((c) => filtro === 'todas' || (c.tipo ?? 'igreja') === filtro);
  const lives = await loadLiveTvChannels();
  const liveByChurchId = new Map(
    lives.filter((l) => l.channel.church_id).map((l) => [l.channel.church_id as string, l]),
  );
  return (
    <>
      <h1>Diretório de igrejas e associações</h1>
      <p>Visite a página pública de cada igreja ou associação, veja cultos e eventos.</p>
      <p className="filtro-chips">
        <Link className={filtro === 'todas' ? 'chip ativo' : 'chip'} href="/igrejas">Todas</Link>{' '}
        <Link className={filtro === 'igreja' ? 'chip ativo' : 'chip'} href="/igrejas?tipo=igreja">Igrejas</Link>{' '}
        <Link className={filtro === 'associacao' ? 'chip ativo' : 'chip'} href="/igrejas?tipo=associacao">Associações</Link>
      </p>
      {churches.length === 0 ? (
        <p className="notice">
          Nenhuma {filtro === 'associacao' ? 'associação' : 'igreja'} cadastrada ainda. Seja a primeira:{' '}
          <Link href="/cadastrar-igreja">criar a página da minha {filtro === 'associacao' ? 'associação' : 'igreja'}</Link>.
        </p>
      ) : (
        <div className="grid">
          {churches.map((c) => (
            <div className="card" key={c.id}>
              <h3>
                {c.name}{' '}
                {(c.tipo ?? 'igreja') === 'associacao' && (
                  <span className="tipo-badge">ASSOCIAÇÃO</span>
                )}{' '}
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
