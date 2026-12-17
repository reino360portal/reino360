import { listChurches } from '../../lib/churches';
import { loadLiveTvChannels } from '../../lib/media';
import IgrejasLista from '../../components/IgrejasLista';

// Diretório de igrejas e associações: a busca é no servidor; a moldura
// (título, filtros, cartões) é do componente cliente IgrejasLista, que
// segue o idioma escolhido no portal.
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
    <IgrejasLista
      filtro={filtro}
      churches={churches.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        city: c.city,
        state: c.state,
        plan: c.plan,
        tipo: c.tipo,
        aoVivo: liveByChurchId.has(c.id),
      }))}
    />
  );
}
