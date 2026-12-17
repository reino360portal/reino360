import UltimasNoticias from '../components/UltimasNoticias';
import HomePrincipal from '../components/HomePrincipal';
import { PREGACAO_DESTAQUE } from '../lib/media';

// Página inicial: este componente de servidor só resolve a URL do vídeo
// da TV em destaque e injeta as Últimas Notícias (componente de
// servidor). Todo o restante da página é o componente cliente
// HomePrincipal, que segue o idioma escolhido no portal (BR | EN).
// Rádio e TV da capa começam sozinhos, sem som (autoplay com som é
// bloqueado pelos navegadores); a pregação em destaque é arquivo de
// vídeo do próprio site (public/videos/), sem link do YouTube.
export default function Home() {
  const tvVideoUrl = PREGACAO_DESTAQUE.media_url;
  return (
    <HomePrincipal
      tvVideoUrl={tvVideoUrl}
      ultimasNoticias={<UltimasNoticias />}
    />
  );
}
