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
      {church.slug === 'missao-mundial-de-integracao-crista' && (
        <p style={{ textAlign: 'center' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-missao-mundial.jpg"
            alt="Logo da Missão Mundial de Integração Cristã"
            style={{ width: 240, maxWidth: '70%', height: 'auto' }}
          />
        </p>
      )}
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
            <em>A tenda vai crescer: Deus está alargando o nosso espaço!</em>
          </p>
          <p className="muted">
            &ldquo;Porque transbordarás para a direita e para a esquerda.&rdquo; (Isaías
            54:3)
          </p>
          <h3>Os 4 movimentos do ano</h3>
          <div className="grid">
            <div className="card">
              <h3>1. ALARGAR o espaço</h3>
              <p>Visão e fé: sonhar maior e preparar lugar para quem vai chegar.</p>
            </div>
            <div className="card">
              <h3>2. ESTENDER as cortinas</h3>
              <p>Alcance: evangelismo, convite e sair das quatro paredes.</p>
            </div>
            <div className="card">
              <h3>3. ALONGAR as cordas</h3>
              <p>Profundidade: ensino da Palavra, discipulado e vida de oração.</p>
            </div>
            <div className="card">
              <h3>4. FIRMAR as estacas</h3>
              <p>
                Estrutura: integrar e firmar cada vida nova, com ministérios fortes.
              </p>
            </div>
          </div>
          <h3>Estratégia do ano — subtemas por trimestre</h3>
          <div className="grid">
            <div className="card">
              <h3>1º trimestre — Alarga a Tenda (visão)</h3>
              <p>
                Série de mensagens em Isaías 54 e culto de lançamento do tema. Cada
                família apresenta a Deus o nome de uma pessoa que quer ver nesta igreja.
              </p>
            </div>
            <div className="card">
              <h3>2º trimestre — Estende as Cortinas (alcance)</h3>
              <p>
                Campanhas evangelísticas, cultos de colheita e convites. Meta: cada
                membro trazer pelo menos um visitante.
              </p>
            </div>
            <div className="card">
              <h3>3º trimestre — Alonga as Cordas (profundidade)</h3>
              <p>
                Discipulado dos novos convertidos, classes de integração e
                fortalecimento das famílias.
              </p>
            </div>
            <div className="card">
              <h3>4º trimestre — Firma as Estacas (estrutura)</h3>
              <p>
                Levantamento de novos obreiros e ministérios, celebração da expansão e
                culto de gratidão pelo ano.
              </p>
            </div>
          </div>
          <h3>Declaração do tema</h3>
          <p>
            &ldquo;Em 2027, nós declaramos: é o Ano da Expansão da Missão Mundial de
            Integração Cristã! Como o Senhor ordenou pela boca do profeta Isaías, nós
            vamos alargar o espaço da nossa tenda, estender as cortinas, alongar as
            cordas e firmar bem as estacas — porque vamos transbordar para a direita e
            para a esquerda. Nenhuma vida que Deus nos confiar vai se perder: quem
            chegar, vai ser integrado, discipulado e firmado nesta casa. 2027, o ano em
            que a tenda cresceu!&rdquo;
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
