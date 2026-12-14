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
          <h3>Plano de Expansão 2027 — Família e Negócios</h3>
          <p>
            A expansão que Deus faz na igreja, Ele faz também dentro de casa e no
            trabalho de cada um. Este é o nosso plano para 2027:
          </p>
          <h3>Parte 1 — Expansão da Família</h3>
          <div className="grid">
            <div className="card">
              <h3>1º trimestre — Alargar (visão dentro de casa)</h3>
              <p>
                Culto doméstico 1 vez por semana, nem que seja 15 minutos. Cada família
                ora o ano todo por um familiar que quer ver na igreja. Uma refeição de
                mesa em família por semana, sem celular.
              </p>
            </div>
            <div className="card">
              <h3>2º trimestre — Estender (a família alcança outras)</h3>
              <p>
                Convidar uma família vizinha ou parente para um culto ou um café em
                casa. A família participa junta de uma ação da igreja. Meta: cada
                família trazendo pelo menos uma pessoa nova.
              </p>
            </div>
            <div className="card">
              <h3>3º trimestre — Alongar (profundidade)</h3>
              <p>
                Pais e filhos nos discipulados e classes da igreja. Resolver pendências
                antigas: perdão e reconciliação dentro de casa. Ensinar as crianças no
                caminho (Provérbios 22:6).
              </p>
            </div>
            <div className="card">
              <h3>4º trimestre — Firmar (estrutura da casa)</h3>
              <p>
                Finanças da casa em ordem: sem dívidas novas e uma reserva começada.
                Renovar os votos da família com Deus e testemunhar no culto de gratidão
                o que Deus expandiu.
              </p>
            </div>
          </div>
          <p className="muted">
            Versículos da família: Josué 24:15 · Salmos 127:1 · Provérbios 22:6.
          </p>
          <h3>Parte 2 — Expansão nos Negócios e no Trabalho</h3>
          <div className="grid">
            <div className="card">
              <h3>1º trimestre — Alargar (visão e planejamento)</h3>
              <p>
                Escrever as metas do ano: quanto quer crescer, em quê, até quando.
                Separar o dinheiro da casa do dinheiro do negócio. Apresentar o plano a
                Deus antes de qualquer passo grande (Provérbios 16:3).
              </p>
            </div>
            <div className="card">
              <h3>2º trimestre — Estender (alcançar mais)</h3>
              <p>
                Divulgar o trabalho toda semana e buscar clientes novos. Fazer uma
                capacitação ou curso na sua área. Crescer com honestidade, sem atalho e
                sem enganar ninguém.
              </p>
            </div>
            <div className="card">
              <h3>3º trimestre — Alongar (qualidade)</h3>
              <p>
                Melhorar a qualidade do produto ou serviço: quem é fiel no pouco,
                cresce. Atender tão bem que o cliente indique outros (Provérbios 22:1).
                Rever preços e custos e cortar o que não dá retorno.
              </p>
            </div>
            <div className="card">
              <h3>4º trimestre — Firmar (consolidação)</h3>
              <p>
                Formar a reserva do negócio (alvo: 1 mês de custos, depois 3). Balanço
                do ano: o que cresceu e o que muda em 2028. Gratidão e generosidade:
                separar parte do crescimento para abençoar (Provérbios 3:9-10).
              </p>
            </div>
          </div>
          <p className="muted">
            Versículos dos negócios: Provérbios 16:3 · Provérbios 3:9-10 · Colossenses
            3:23 · Provérbios 10:4.
          </p>
          <p>
            <strong>Os 4 princípios que valem para os dois:</strong> visão (alargar),
            ação (estender), profundidade (alongar) e estrutura (firmar as estacas).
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
