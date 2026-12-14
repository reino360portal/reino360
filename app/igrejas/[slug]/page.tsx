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
      {church.slug === 'missao-mundial-de-integracao-crista' && (
        <section className="card tema-ano">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/banner-tema-2027-expansao.jpg"
            alt="2027 — Ano da Expansão — Missão Mundial de Integração Cristã"
            style={{ width: '100%', height: 'auto', borderRadius: 12, display: 'block' }}
          />
          <h2>2027 — Ano da Expansão</h2>
          <p>
            <strong>
              &ldquo;Alarga o espaço da tua tenda, e estendam-se as cortinas das tuas
              habitações; não o impeças; alonga as tuas cordas, e firma bem as tuas
              estacas.&rdquo;
            </strong>{' '}
            (Isaías 54:2)
          </p>
          <p>
            <em>A tenda vai crescer: Deus está alargando o nosso espaço!</em> Em 2027
            vamos <strong>alargar</strong> o espaço (visão e fé), <strong>estender</strong>{' '}
            as cortinas (evangelismo e alcance), <strong>alongar</strong> as cordas
            (Palavra e discipulado) e <strong>firmar</strong> as estacas (integrar e
            firmar cada vida nova nesta casa).
          </p>
          <p className="muted">
            &ldquo;Porque transbordarás para a direita e para a esquerda.&rdquo; (Isaías
            54:3)
          </p>
        </section>
      )}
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
