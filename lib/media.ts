import { getSupabase, isSupabaseConfigured } from './supabase';
import { listChurches } from './churches';
import type { MediaChannel, MediaItem, PodcastEpisode } from './types';

// ---------- YouTube ----------

// Extrai o ID do vídeo de URLs do YouTube (watch, youtu.be, /live/, /embed/).
export function youtubeVideoId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtube.com')) {
      const v = u.searchParams.get('v');
      if (v) return v;
      const live = u.pathname.match(/^\/live\/([\w-]{6,})/);
      if (live) return live[1];
      const embed = u.pathname.match(/^\/embed\/([\w-]{6,})/);
      if (embed) return embed[1];
    }
    if (u.hostname === 'youtu.be') {
      const id = u.pathname.replace(/^\//, '').split(/[?&#]/)[0];
      if (id) return id;
    }
    return null;
  } catch {
    return null;
  }
}

// URL de embed para o player. Também aceita o formato de live por canal:
// https://www.youtube.com/embed/live_stream?channel=ID_DO_CANAL
export function youtubeEmbedUrl(url: string): string | null {
  const id = youtubeVideoId(url);
  if (id) return `https://www.youtube.com/embed/${id}`;
  try {
    const u = new URL(url);
    const channel = u.searchParams.get('channel');
    if (u.pathname.includes('live_stream') && channel) {
      return `https://www.youtube.com/embed/live_stream?channel=${channel}`;
    }
  } catch {
    // ignora
  }
  return null;
}

// ---------- Instagram ----------

// URL de embed oficial do Instagram para reels e posts:
// instagram.com/reel/<codigo> ou instagram.com/p/<codigo> (com ou sem
// www, com barra final ou parâmetros) vira o /embed/ correspondente.
// Usa o embed oficial, sem depender de URLs assinadas (que expiram).
// Retorna null se não for um link do Instagram.
export function instagramEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url.trim());
    if (!u.hostname.endsWith('instagram.com')) return null;
    const m = u.pathname.match(/^\/(reel|p)\/([A-Za-z0-9_-]+)/);
    if (!m) return null;
    return `https://www.instagram.com/${m[1]}/${m[2]}/embed/`;
  } catch {
    return null;
  }
}

export function formatDuration(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  if (m >= 60) {
    const h = Math.floor(m / 60);
    return `${h}h ${String(m % 60).padStart(2, '0')}min`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

// ---------- Spotify ----------
// Playlist de louvor de exemplo da rádio do portal.
export const DEFAULT_SPOTIFY_PLAYLIST_ID = '061jx8DxM6A8V0qEQFxGT3';
export const DEFAULT_SPOTIFY_PLAYLIST_URL =
  'https://open.spotify.com/playlist/061jx8DxM6A8V0qEQFxGT3';
export const DEFAULT_SPOTIFY_PLAYLIST_TITLE =
  'GOSPEL 2027 — As mais ouvidas | Louvores e Adoração';

// Extrai o ID da playlist de um link do Spotify
// (open.spotify.com/playlist/ID, embed/playlist/ID) ou do ID direto.
export function spotifyPlaylistId(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  // ID direto (22 caracteres alfanuméricos)
  if (/^[A-Za-z0-9]{22}$/.test(trimmed)) return trimmed;
  try {
    const u = new URL(trimmed);
    if (u.hostname.includes('spotify.com')) {
      const m = u.pathname.match(/\/playlist\/([A-Za-z0-9]{22})/);
      if (m) return m[1];
    }
  } catch {
    // ignora
  }
  return null;
}

// URL de embed do player do Spotify (tema escuro). Retorna null se o
// link não for uma playlist válida.
export function spotifyEmbedUrl(url: string | null | undefined): string | null {
  const id = spotifyPlaylistId(url);
  if (!id) return null;
  return `https://open.spotify.com/embed/playlist/${id}?theme=0`;
}

// ---------- YouTube — músicas inteiras na rádio ----------
// Vídeo de louvor de exemplo da rádio do portal: 19 louvores completos
// em sequência (1h30 de adoração). O YouTube toca as músicas inteiras
// sem precisar entrar em nenhuma conta.
export const DEFAULT_YOUTUBE_MUSIC_VIDEO_ID = 'FFf1KgRoGbI';
export const DEFAULT_YOUTUBE_MUSIC_URL =
  'https://www.youtube.com/watch?v=FFf1KgRoGbI';
export const DEFAULT_YOUTUBE_MUSIC_TITLE =
  'Louvores Gospel e Worship Internacional — quase 6h de adoração';

// Vídeo de worship internacional da programação da rádio (pedido do
// Waldir em 2026-12-08): coletânea com mais de 3 horas de louvores em
// inglês (Hillsong, Elevation Worship, Bethel Music, Kari Jobe,
// Lauren Daigle). Ele entra na sequência do embed (parâmetro playlist)
// logo depois do vídeo brasileiro: a rádio toca 1h30 de louvor gospel
// + a coletânea internacional, e recomeça — quase 6 horas de
// programação antes de repetir.
export const RADIO_INTERNACIONAL_VIDEO_ID = 'GGAT2r4Ki14';

// Duração aproximada (segundos) de cada vídeo da programação da rádio,
// usada para sortear um ponto de início sem cair no fim do vídeo.
export const RADIO_DURACAO_SEGUNDOS: Record<string, number> = {
  FFf1KgRoGbI: 5340, // Louvores Gospel 2026 (~1h29)
  GGAT2r4Ki14: 12480, // Worship internacional (~3h28)
};

// IDs da programação padrão da rádio, na ordem normal de exibição.
export const RADIO_PROGRAMACAO_IDS: string[] = [
  'FFf1KgRoGbI',
  RADIO_INTERNACIONAL_VIDEO_ID,
];

// Sorteia a entrada da rádio (pedido do Waldir em 2026-12-08): a cada
// visita, um vídeo da programação começa primeiro, num ponto aleatório
// dele — assim quem entra (ou volta) não ouve sempre os mesmos louvores
// na mesma ordem desde o começo.
export function embaralharRadio(ids: string[]): {
  id: string;
  inicio: number;
  restantes: string[];
} {
  const ordem = [...ids];
  for (let i = ordem.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ordem[i], ordem[j]] = [ordem[j], ordem[i]];
  }
  const [id, ...restantes] = ordem;
  const duracao = RADIO_DURACAO_SEGUNDOS[id] ?? 3600;
  const inicio = Math.floor(Math.random() * Math.max(60, duracao - 240));
  return { id, inicio, restantes };
}

// ---------- Versículo narrado da rádio ----------
// A cada VERSICULO_RADIO_INTERVALO_SEGUNDOS de louvor efetivamente
// tocando (900s = 15 min ≈ 3 louvores), a rádio pausa o vídeo do
// YouTube e exibe um vídeo curto de versículo gravado pelo Waldir,
// depois retoma o louvor do ponto em que parou. Os vídeos ficam em
// public/versiculos/; para somar um novo à rotação, basta acrescentar
// a URL dele nesta lista.
export const VERSICULOS_RADIO_URLS: string[] = [
  '/versiculos/versiculo-01.mp4',
  '/versiculos/versiculo-02.mp4',
  '/versiculos/versiculo-03.mp4',
  '/versiculos/versiculo-04.mp4',
  '/versiculos/versiculo-05.mp4',
  '/versiculos/versiculo-06.mp4',
  '/versiculos/versiculo-07.mp4',
  '/versiculos/versiculo-08.mp4',
  '/versiculos/versiculo-09.mp4',
];
// Versículos em inglês da rádio americana (o primeiro, Isaías 40:31,
// foi gerado pelo Waldir e conferido palavra por palavra em
// 2026-12-18). Versículo novo em inglês entra nesta lista.
export const VERSICULOS_RADIO_URLS_EN: string[] = [
  '/versiculos/versiculo-en-01.mp4',
  '/versiculos/versiculo-en-02.mp4',
];
export const VERSICULO_RADIO_INTERVALO_SEGUNDOS = 900;
export const VERSICULO_RADIO_POSTER = '/versiculo-radio-poster.jpg';
// Anúncio da rádio gravado pelo Waldir (2026-12-12): entra nos mesmos
// intervalos dos versículos, alternando com eles (um intervalo é
// versículo, o seguinte é o anúncio, e assim por diante).
export const ANUNCIO_RADIO_URL = '/anuncio-radio.mp4';
export const ANUNCIO_RADIO_URL_EN = '/anuncio-radio-en.mp4';

// ---------- Podcasts evangélicos recomendados (YouTube) ----------
// Pedido do Waldir em 2026-12-13: a página de Podcast estava vazia;
// estes podcasts de terceiros tocam pelo PLAYER OFICIAL do YouTube
// embutido (nada é baixado nem re-hospedado) — o episódio continua no
// canal do criador, que recebe as visualizações, e cada cartão mostra
// o crédito do canal. Todos verificados via yt-dlp em 2026-12-13:
// playable_in_embed=true. Lista inicial para aprovação dele.
export interface PodcastRecomendado {
  nome: string;
  canal: string;
  canal_url: string;
  video_id: string;
  episodio: string;
  descricao: string;
  descricao_en: string;
}
export const PODCASTS_RECOMENDADOS: PodcastRecomendado[] = [
  {
    nome: 'Café com Deus Pai',
    canal: 'Café com Deus Pai | Junior Rostirola',
    canal_url: 'https://www.youtube.com/channel/UCn9Od8-VOTutAMoqsIYaazQ',
    video_id: 'y8Uph-2AuAw',
    episodio: 'Amor é relacionamento',
    descricao: 'Devocional diário com o pastor Junior Rostirola — uma palavra curta de fé para começar o dia.',
    descricao_en: 'Daily devotional with Pastor Junior Rostirola — a short word of faith to start your day.',
  },
  {
    nome: 'BrunetCast',
    canal: 'BrunetCast',
    canal_url: 'https://www.youtube.com/channel/UCMelqgWsTe9ZZbmxbnxtxMA',
    video_id: 'ZY4qrCflECE',
    episodio: 'Como salvar seu casamento e proteger sua família — com Camila Vieira',
    descricao: 'Conversas de Tiago Brunet sobre família, propósito e vida com Deus.',
    descricao_en: 'Tiago Brunet talks about family, purpose and life with God.',
  },
  {
    nome: 'JesusCopy Podcast',
    canal: 'JesusCopy',
    canal_url: 'https://www.youtube.com/channel/UC-lB2nyJ4lZXTgFoJ8bxh0A',
    video_id: 'WdqmEUOBXfA',
    episodio: 'Teo Hayashi & Douglas Gonçalves — episódio 253',
    descricao: 'Entrevistas sobre avivamento, juventude e uma vida parecida com Jesus.',
    descricao_en: 'Interviews about revival, youth and living like Jesus.',
  },
  {
    nome: 'BTCast',
    canal: 'A Casa da Teologia',
    canal_url: 'https://www.youtube.com/channel/UCZl3mcHQ9qNBq1YWCPdkXhQ',
    video_id: 'sqOcS178epw',
    episodio: 'Pecado original — BTCast 607',
    descricao: 'Teologia bíblica explicada com profundidade e linguagem simples, do pessoal do BiboTalk.',
    descricao_en: 'Bible theology explained in depth with simple language, by the BiboTalk team.',
  },
  {
    nome: 'Dunamis Podcast',
    canal: 'Dunamis Movement',
    canal_url: 'https://www.youtube.com/channel/UCUNHjCzYm7P8gbBlWS3La0Q',
    video_id: 'mJ8sq-mLTQ8',
    episodio: 'Namoro cristão: como escolher a pessoa certa? — episódio 152',
    descricao: 'Conversas do movimento Dunamis sobre fé, cultura e a nova geração.',
    descricao_en: 'Conversations from the Dunamis movement about faith, culture and the new generation.',
  },
  {
    nome: 'Irmãos.com',
    canal: 'Podcast irmãos ponto com',
    canal_url: 'https://www.youtube.com/channel/UCTknjfE2D2R-UtDNcpSrlMw',
    video_id: 'aysP53IKzz0',
    episodio: 'Vivendo no estreito — com Rodolfo Abrantes (episódio 670)',
    descricao: 'Um dos podcasts cristãos mais antigos do Brasil: bate-papo sobre fé e vida real.',
    descricao_en: 'One of Brazil’s longest-running Christian podcasts: real talk about faith and life.',
  },
];

// ---------- Fila de louvores da rádio (música por música) ----------
// Pedido do Waldir em 2026-12-12: a rádio toca UM louvor por vez e o
// site comanda a fila — assim os intervalos (anúncio/versículo) caem
// sempre no vão entre uma música e outra. Todas verificadas via
// yt-dlp: playable_in_embed=true, 180–600s, canal oficial/grande.
// As 3 primeiras são as versões da música favorita dele.
export interface MusicaRadio {
  id: string;
  titulo: string;
  artista: string;
  duracao_seg: number;
  bloco: string;
}
export const RADIO_MUSICAS: MusicaRadio[] = [
  { id: '5m76kPWAEkQ', titulo: 'When Jesus Sat at Our Table (instrumental)', artista: 'Budd Synth', duracao_seg: 218, bloco: 'favorita' },
  { id: 'Oi_-N6DB5L8', titulo: 'When Jesus Sat at Our Table (em inglês, cantada)', artista: 'Michael Bennett & Family', duracao_seg: 353, bloco: 'favorita' },
  { id: 'ugCSPvMEono', titulo: 'Quando Jesus Sentou a Nossa Mesa (em português)', artista: 'Amarildo Toledo', duracao_seg: 329, bloco: 'favorita' },
  { id: '1vUXTdlwhK8', titulo: 'Ressuscita-me', artista: 'Aline Barros', duracao_seg: 307, bloco: 'atual' },
  { id: 'f097WHc7h3g', titulo: 'Faz Chover', artista: 'Fernandinho', duracao_seg: 311, bloco: 'atual' },
  { id: 'YnrN0o0lubM', titulo: 'Lugar Secreto', artista: 'Gabriela Rocha', duracao_seg: 423, bloco: 'atual' },
  { id: 'NDbEr6cF4nI', titulo: 'Deus de Promessas', artista: 'Diante do Trono', duracao_seg: 322, bloco: 'atual' },
  { id: 'o6bSuclgy5w', titulo: 'Arde Outra Vez', artista: 'Thalles Roberto', duracao_seg: 430, bloco: 'atual' },
  { id: 'WdYO0JtOm0A', titulo: 'Raridade', artista: 'Anderson Freire', duracao_seg: 294, bloco: 'atual' },
  { id: 'wyhJ157GF24', titulo: 'Advogado Fiel', artista: 'Bruna Karla', duracao_seg: 305, bloco: 'atual' },
  { id: '2LeqOo2EV24', titulo: 'Oceanos (Onde Meus Pés Podem Falhar)', artista: 'Hillsong em Português', duracao_seg: 478, bloco: 'atual' },
  { id: '3q-pRKf-VaQ', titulo: 'Teu Amor Não Falha', artista: 'Nívea Soares', duracao_seg: 480, bloco: 'atual' },
  { id: '8JOvwxAZ-zo', titulo: 'Nada Além do Sangue', artista: 'Fernandinho', duracao_seg: 408, bloco: 'atual' },
  { id: 'rLHJ9qvSvSQ', titulo: 'Toque no Altar', artista: 'Ministério Apascentar', duracao_seg: 290, bloco: 'atual' },
  { id: 'D1GDDvrfnfc', titulo: 'Galileu', artista: 'Fernandinho', duracao_seg: 466, bloco: 'atual' },
  { id: 'NKcGfg_fS4Y', titulo: 'A Igreja Vem', artista: 'Anderson Freire', duracao_seg: 340, bloco: 'atual' },
  { id: 'DLylnuD6iDc', titulo: 'Sou Humano', artista: 'Bruna Karla', duracao_seg: 291, bloco: 'atual' },
  { id: 'e-QIQWy43wk', titulo: 'Águas Purificadoras', artista: 'Diante do Trono', duracao_seg: 410, bloco: 'atual' },
  { id: 'Z6cONvRUFZQ', titulo: 'Me Atraiu', artista: 'Gabriela Rocha', duracao_seg: 507, bloco: 'atual' },
  { id: 'tFn8561bnYY', titulo: 'Espelhos Mágicos', artista: 'Oficina G3', duracao_seg: 338, bloco: 'anos90' },
  { id: '0QmfdJ6W8I4', titulo: 'Amor de Deus', artista: 'Fruto Sagrado', duracao_seg: 259, bloco: 'anos90' },
  { id: 'erlhNkjKfpw', titulo: 'Apocalipse Now', artista: 'Katsbarnea', duracao_seg: 367, bloco: 'anos90' },
  { id: 'GkHHw8F37m4', titulo: 'Vem Viver na Luz', artista: 'Banda e Voz', duracao_seg: 214, bloco: 'anos90' },
  { id: 'AoWBb5Z-vo8', titulo: 'Na Extremidade', artista: 'Marina de Oliveira', duracao_seg: 329, bloco: 'anos90' },
  { id: 'gCMy0UFQqkY', titulo: 'Mestre', artista: 'Cristina Mel', duracao_seg: 252, bloco: 'anos90' },
  { id: 'FGr3Jn-vzto', titulo: 'Imagine', artista: 'Cassiane', duracao_seg: 296, bloco: 'anos90' },
  { id: '3cJf8vlrqEU', titulo: 'Com Cristo É Vencer', artista: 'Cassiane', duracao_seg: 271, bloco: 'anos90' },
  { id: '4JC74xMzpOo', titulo: 'Sonhos de Deus', artista: 'Ludmila Ferber', duracao_seg: 366, bloco: 'anos90' },
  { id: 'NH0NmP0ektc', titulo: 'Amo o Senhor', artista: 'Fernanda Brum', duracao_seg: 245, bloco: 'anos90' },
  { id: 'ZB_e2yp3oxM', titulo: 'Espírito Santo', artista: 'Fernanda Brum', duracao_seg: 274, bloco: 'anos90' },
  { id: 'M_b-wmdj3vo', titulo: 'Fala Comigo', artista: 'Eyshila', duracao_seg: 373, bloco: 'anos90' },
  { id: '5cUhcZ4jMrw', titulo: 'Rompendo em Fé', artista: 'Kleber Lucas / Comunidade da Zona Sul', duracao_seg: 353, bloco: 'anos90' },
  { id: 'y1CYjbWssAA', titulo: 'O Poder do Teu Amor', artista: 'Aline Barros', duracao_seg: 387, bloco: 'anos90' },
  { id: 'U4l40DvaeGw', titulo: 'Aclama ao Senhor', artista: 'Diante do Trono', duracao_seg: 446, bloco: 'anos90' },
  { id: 'plQgvp9jAmA', titulo: 'Segura na Mão de Deus', artista: 'Harpa Cristã', duracao_seg: 313, bloco: 'anos90' },
  { id: 'r6nSvtUDysc', titulo: 'Quão Grande És Tu', artista: 'Diante do Trono', duracao_seg: 429, bloco: 'anos90' },
  { id: 'nQWFzMvCfLE', titulo: 'What a Beautiful Name', artista: 'Hillsong Worship', duracao_seg: 343, bloco: 'internacional' },
  { id: '9sE5kEnitqE', titulo: 'Goodness of God', artista: 'CeCe Winans', duracao_seg: 296, bloco: 'internacional' },
  { id: 'fd24fpsF1Qw', titulo: 'Believe For It', artista: 'CeCe Winans', duracao_seg: 501, bloco: 'internacional' },
  { id: 'Z0QG3rhbIO4', titulo: 'Alabaster Box', artista: 'CeCe Winans', duracao_seg: 333, bloco: 'internacional' },
  { id: 'XtwIT8JjddM', titulo: '10,000 Reasons (Bless the Lord)', artista: 'Matt Redman', duracao_seg: 261, bloco: 'internacional' },
  { id: 'KBD18rsVJHk', titulo: 'How Great Is Our God', artista: 'Chris Tomlin', duracao_seg: 305, bloco: 'internacional' },
  { id: 'OP-00EwLdiU', titulo: 'Oceans (Where Feet May Fail)', artista: 'Hillsong UNITED', duracao_seg: 577, bloco: 'internacional' },
  { id: 'Y-4NFvI5U9w', titulo: 'Amazing Grace (My Chains Are Gone)', artista: 'Chris Tomlin', duracao_seg: 269, bloco: 'internacional' },
  { id: 'YUQQukbJr_s', titulo: 'Tomorrow', artista: 'The Winans', duracao_seg: 250, bloco: 'internacional' },
  { id: 'nFQD11pp4Dw', titulo: 'Ain\'t No Need to Worry', artista: 'The Winans', duracao_seg: 345, bloco: 'internacional' },
  { id: '9XqD18gTTAk', titulo: 'Sumérgeme', artista: 'Jesús Adrián Romero', duracao_seg: 328, bloco: 'espanhol' },
  { id: 'UH26iZjp2Tw', titulo: 'Con Mi Dios', artista: 'Jesús Adrián Romero', duracao_seg: 245, bloco: 'espanhol' },
  { id: '3tSz1I1XogE', titulo: 'Mi Universo', artista: 'Jesús Adrián Romero', duracao_seg: 254, bloco: 'espanhol' },
];

// ---------- Fila de louvores em inglês (modo EN) ----------
// Divisão de conteúdo por idioma (pedido do Waldir em 2026-12-18):
// quando o idioma ativo é EN (site americano Kingdom 360), a rádio
// toca ESTA fila, só de louvores em inglês, em sequência contínua —
// SEM os intervalos em português (anúncio e versículos gravados por
// ele), que ficam só no modo PT. As 12 primeiras reaproveitam músicas
// já verificadas da fila PT (as versões em inglês da favorita dele e o
// bloco internacional); as demais foram verificadas em 2026-12-18 via
// yt-dlp: playable_in_embed=true, 180–600s, canais oficiais/grandes.
// Lista de pesquisa em ~/workspace/radio-musicas/musicas-en.json.
export const RADIO_MUSICAS_EN: MusicaRadio[] = [
  { id: '5m76kPWAEkQ', titulo: 'When Jesus Sat at Our Table (instrumental)', artista: 'Budd Synth', duracao_seg: 218, bloco: 'favorita' },
  { id: 'Oi_-N6DB5L8', titulo: 'When Jesus Sat at Our Table', artista: 'Michael Bennett & Family', duracao_seg: 353, bloco: 'favorita' },
  { id: 'nQWFzMvCfLE', titulo: 'What a Beautiful Name', artista: 'Hillsong Worship', duracao_seg: 343, bloco: 'worship' },
  { id: 'lKw6uqtGFfo', titulo: 'Who You Say I Am', artista: 'Hillsong Worship', duracao_seg: 335, bloco: 'worship' },
  { id: 'dQl4izxPeNU', titulo: 'King of Kings', artista: 'Hillsong Worship', duracao_seg: 290, bloco: 'worship' },
  { id: 'OP-00EwLdiU', titulo: 'Oceans (Where Feet May Fail)', artista: 'Hillsong UNITED', duracao_seg: 577, bloco: 'worship' },
  { id: 'zmNc0L7Ac5c', titulo: 'Another in the Fire', artista: 'Hillsong UNITED', duracao_seg: 503, bloco: 'worship' },
  { id: 'KwX1f2gYKZ4', titulo: 'Graves Into Gardens', artista: 'Elevation Worship', duracao_seg: 453, bloco: 'worship' },
  { id: 'rYQ5yXCc_CA', titulo: 'O Come to the Altar', artista: 'Elevation Worship', duracao_seg: 354, bloco: 'worship' },
  { id: 'mC-zw0zCCtg', titulo: 'Jireh', artista: 'Elevation Worship & Maverick City Music', duracao_seg: 599, bloco: 'worship' },
  { id: '0TrVCZF-4pI', titulo: 'Man of Your Word', artista: 'Maverick City Music', duracao_seg: 546, bloco: 'worship' },
  { id: 'XtwIT8JjddM', titulo: '10,000 Reasons (Bless the Lord)', artista: 'Matt Redman', duracao_seg: 261, bloco: 'worship' },
  { id: 'KBD18rsVJHk', titulo: 'How Great Is Our God', artista: 'Chris Tomlin', duracao_seg: 305, bloco: 'worship' },
  { id: 'Y-4NFvI5U9w', titulo: 'Amazing Grace (My Chains Are Gone)', artista: 'Chris Tomlin', duracao_seg: 269, bloco: 'worship' },
  { id: 'CqybaIesbuA', titulo: 'Good Good Father', artista: 'Chris Tomlin', duracao_seg: 297, bloco: 'worship' },
  { id: 'NJpt1hSYf2o', titulo: 'Our God', artista: 'Chris Tomlin', duracao_seg: 327, bloco: 'worship' },
  { id: '9sE5kEnitqE', titulo: 'Goodness of God', artista: 'CeCe Winans', duracao_seg: 296, bloco: 'gospel' },
  { id: 'fd24fpsF1Qw', titulo: 'Believe For It', artista: 'CeCe Winans', duracao_seg: 501, bloco: 'gospel' },
  { id: 'Z0QG3rhbIO4', titulo: 'Alabaster Box', artista: 'CeCe Winans', duracao_seg: 333, bloco: 'gospel' },
  { id: 'ZPHXL8Poku0', titulo: 'Never Lost', artista: 'CeCe Winans', duracao_seg: 251, bloco: 'gospel' },
  { id: 'YUQQukbJr_s', titulo: 'Tomorrow', artista: 'The Winans', duracao_seg: 250, bloco: 'gospel' },
  { id: 'nFQD11pp4Dw', titulo: 'Ain\'t No Need to Worry', artista: 'The Winans', duracao_seg: 345, bloco: 'gospel' },
  { id: 'sIaT8Jl2zpI', titulo: 'You Say', artista: 'Lauren Daigle', duracao_seg: 271, bloco: 'worship' },
  { id: '3rT8Re1EIQc', titulo: 'Who Am I', artista: 'Casting Crowns', duracao_seg: 334, bloco: 'worship' },
  { id: 'SE_M9noEhNE', titulo: 'Waymaker', artista: 'Michael W. Smith', duracao_seg: 439, bloco: 'worship' },
  { id: 'zbvvVwQcbus', titulo: 'Above All', artista: 'Michael W. Smith', duracao_seg: 277, bloco: 'worship' },
  { id: 'u-1fwZtKJSM', titulo: 'Living Hope', artista: 'Phil Wickham', duracao_seg: 331, bloco: 'worship' },
  { id: 'f8TkUMJtK5k', titulo: 'No Longer Slaves', artista: 'Bethel Music', duracao_seg: 369, bloco: 'worship' },
  { id: 'QnC7z03QkEM', titulo: 'The Blessing', artista: 'Kari Jobe & Cody Carnes', duracao_seg: 465, bloco: 'worship' },
  { id: 'N_lrrq_opng', titulo: 'I Can Only Imagine', artista: 'MercyMe', duracao_seg: 247, bloco: 'worship' },
];


// Opções de reprodução do embed do YouTube. Navegadores bloqueiam
// autoplay COM som; autoplay mudo é permitido. O loop exige o parâmetro
// playlist com o mesmo ID do vídeo. jsapi liga a API do player
// (enablejsapi=1), que permite controlar o som por postMessage
// (unMute/mute/setVolume) a partir de um botão da página.
export interface YoutubeEmbedOptions {
  autoplay?: boolean;
  mute?: boolean;
  loop?: boolean;
  jsapi?: boolean;
  // Vídeos extras tocados em sequência depois do vídeo principal
  // (entram no parâmetro playlist do embed, junto com o loop).
  playlistIds?: string[];
  // Segundo em que o primeiro vídeo começa (parâmetro start) — a rádio
  // usa para entrar num ponto sorteado do louvor, não sempre no início.
  startSeconds?: number;
}

// URL de embed do YouTube sem rastreadores (youtube-nocookie), como o
// vídeo de louvor da rádio. Aceita link do YouTube (watch?v=, youtu.be,
// /live/, /embed/) ou o ID direto. Retorna null se não der para
// identificar o vídeo.
export function youtubeNocookieEmbedUrl(
  url: string | null | undefined,
  options?: YoutubeEmbedOptions,
): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  // ID direto (11 caracteres) ou extraído do link.
  const id = /^[\w-]{11}$/.test(trimmed) ? trimmed : youtubeVideoId(trimmed);
  if (!id) return null;
  const base = `https://www.youtube-nocookie.com/embed/${id}`;
  if (
    !options ||
    (!options.autoplay &&
      !options.mute &&
      !options.loop &&
      !options.jsapi &&
      !options.startSeconds)
  ) {
    return base;
  }
  const params = new URLSearchParams();
  if (options.autoplay) params.set('autoplay', '1');
  if (options.mute) params.set('mute', '1');
  if (options.startSeconds)
    params.set('start', String(Math.floor(options.startSeconds)));
  if (options.loop) {
    params.set('loop', '1');
    params.set('playlist', [id, ...(options.playlistIds ?? [])].join(','));
  }
  if (options.jsapi) params.set('enablejsapi', '1');
  return `${base}?${params.toString()}`;
}

// URL de embed (youtube-nocookie, sem rastreadores) do vídeo de louvor.
// Aceita link do YouTube (watch?v=, youtu.be, /live/, /embed/) ou o ID
// direto. Retorna null se não der para identificar o vídeo.
export function youtubeMusicEmbedUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  // ID direto (11 caracteres)
  if (/^[\w-]{11}$/.test(trimmed)) {
    return `https://www.youtube-nocookie.com/embed/${trimmed}`;
  }
  const id = youtubeVideoId(trimmed);
  if (!id) return null;
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

// ---------- Dados de exemplo ----------
// Vídeos e áudios de exemplo (arquivos públicos de demonstração). São
// marcados com is_example = true e a igreja deve trocá-los pelo conteúdo
// dela no painel (aba "TV, Rádio e Podcast").

const SAMPLE_VIDEO_1 =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
const SAMPLE_VIDEO_2 = 'https://media.w3.org/2010/05/sintel/trailer.mp4';
const SAMPLE_AUDIO_1 = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
const SAMPLE_AUDIO_2 = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3';

export const EXAMPLE_VIDEOS: MediaItem[] = [
  {
    id: 'ex-video-1',
    church_id: null,
    kind: 'video',
    title: 'Vídeo de exemplo — Culto de domingo',
    description:
      'Exemplo de vídeo gravado. Troque pelo link do culto da sua igreja no painel (aba "TV, Rádio e Podcast").',
    media_url: SAMPLE_VIDEO_1,
    thumbnail_url: null,
    duration_text: '5 seg',
    published_at: '2026-12-04T10:00:00.000Z',
    is_example: true,
  },
  {
    id: 'ex-video-2',
    church_id: null,
    kind: 'video',
    title: 'Vídeo de exemplo — Pregação da semana',
    description:
      'Exemplo de pregação gravada. Cadastre o link do YouTube ou do arquivo de vídeo da sua igreja no painel.',
    media_url: SAMPLE_VIDEO_2,
    thumbnail_url: null,
    duration_text: '52 seg',
    published_at: '2026-12-03T10:00:00.000Z',
    is_example: true,
  },
];

// Pregação do Pr WLenz — conteúdo próprio do dono do portal (sem
// direitos autorais de terceiros). Desde 2026-12-13, a pedido dele,
// os vídeos dele NÃO ficam mais no YouTube: os arquivos foram baixados
// do canal dele e ficam hospedados no próprio site (public/videos/).
// Esta é o destaque no topo da TV (/tv): toca sozinha, sem som e em
// loop contínuo, com o botão "Ouvir com som".
export const PREGACAO_DESTAQUE: MediaItem = {
  id: 'portal-pregacao-cura-interior-wlenz',
  church_id: null,
  kind: 'video',
  title: 'Cura Interior - Pr. WLenz',
  description:
    'Pregação do Pr. WLenz — conteúdo do próprio portal Reino360. Também toca sem parar no destaque no topo da TV.',
  media_url: '/videos/pregacao-cura-interior.mp4',
  thumbnail_url: null,
  duration_text: null,
  published_at: '2026-12-05T18:49:00.000Z',
  is_example: false,
};

export const PREGACAO_SEGREDOS: MediaItem = {
  id: 'portal-pregacao-segredos-wlenz',
  church_id: null,
  kind: 'video',
  title: 'SEGREDOS QUE VOCÊ PRECISA APRENDER - Pr. WLenz',
  description:
    'Pregação do Pr. WLenz — conteúdo do próprio portal Reino360.',
  media_url: '/videos/pregacao-segredos.mp4',
  thumbnail_url: null,
  duration_text: null,
  published_at: '2026-12-05T15:12:00.000Z',
  is_example: false,
};

// Vídeos do portal — não são exemplos: aparecem na TV para todos os
// visitantes, com ou sem ?igreja=. A pregação em destaque vem primeiro;
// depois os reels do Instagram do Pr WLenz (@prwlenz), que tocam pelo
// embed oficial do Instagram (sem URLs assinadas, que expiram).
export const PORTAL_VIDEOS: MediaItem[] = [
  PREGACAO_DESTAQUE,
  PREGACAO_SEGREDOS,
  {
    id: 'portal-reel-proverbios-4',
    church_id: null,
    kind: 'video',
    title: 'Cuide do seu coração — Provérbios 4:18-23',
    description:
      'A Palavra de Deus nos ensina grandes princípios para uma vida de sabedoria: o caminho dos justos brilha cada vez mais. Guarde a Palavra no coração — do coração procedem as fontes da vida. — Pr WLenz',
    media_url: 'https://www.instagram.com/reel/DfxFLkOuvzV/',
    thumbnail_url: null,
    duration_text: '0:48',
    published_at: '2026-11-15T07:16:24.000Z',
    is_example: false,
  },
  {
    id: 'portal-reel-isaias-40',
    church_id: null,
    kind: 'video',
    title: 'Deus não perdeu o controle da sua história — Isaías 40',
    description:
      'Você pode estar cansado, mas Deus não perdeu o controle da sua história! O Senhor fortalece o cansado e renova as forças dos que esperam nele. — Pr WLenz',
    media_url: 'https://www.instagram.com/reel/Df-vnAvOdGE/',
    thumbnail_url: null,
    duration_text: '1:00',
    published_at: '2026-11-20T14:37:20.000Z',
    is_example: false,
  },
];

// Hinos da Harpa Cristã — vídeos do portal, não são exemplos: aparecem
// na TV para todos os visitantes, com ou sem ?igreja=. Os 640 hinos da
// Harpa Cristã são de domínio público (letra e melodia livres de direitos
// autorais); cada gravação pertence ao canal que a produziu — por isso os
// vídeos só são incorporados pelo player oficial do YouTube
// (youtube-nocookie), sem baixar nem subir o arquivo. Coletâneas primeiro
// (deixam a TV rodando sem parar), hinos avulsos com letra depois.
export const HARPA_VIDEOS: MediaItem[] = [
  // Coletâneas
  {
    id: 'harpa-1-hora',
    church_id: null,
    kind: 'video',
    title: '1 Hora de Hinos da Harpa Cristã',
    description:
      'Coletânea com vários hinos da Harpa Cristã — deixe a TV rodando.',
    media_url: 'https://www.youtube.com/watch?v=PpNn04prHro',
    thumbnail_url: null,
    duration_text: '1:04:29',
    published_at: '2026-12-05T12:00:00.000Z',
    is_example: false,
  },
  {
    id: 'harpa-10-hinos-eternos',
    church_id: null,
    kind: 'video',
    title: 'Harpa Cristã | 10 Hinos Eternos para Momentos com Deus',
    description:
      'Coletânea com 10 hinos eternos da Harpa Cristã para momentos com Deus.',
    media_url: 'https://www.youtube.com/watch?v=IX50TLWAI_E',
    thumbnail_url: null,
    duration_text: '36:32',
    published_at: '2026-12-05T12:00:00.000Z',
    is_example: false,
  },
  {
    id: 'harpa-coletanea-11-hinos',
    church_id: null,
    kind: 'video',
    title: 'Coletânea – Hinos da Harpa Cristã (11 Hinos Eternos)',
    description:
      'Coletânea de louvor tradicional com 11 hinos eternos da Harpa Cristã.',
    media_url: 'https://www.youtube.com/watch?v=4HIv8W3--78',
    thumbnail_url: null,
    duration_text: '37:38',
    published_at: '2026-12-05T12:00:00.000Z',
    is_example: false,
  },
  {
    id: 'harpa-vol-4',
    church_id: null,
    kind: 'video',
    title: 'Os Melhores Hinos da Harpa Cristã – Vol. 4',
    description:
      'Coletânea com os melhores hinos da Harpa Cristã — deixe a TV rodando.',
    media_url: 'https://www.youtube.com/watch?v=KuxhsO3DD0s',
    thumbnail_url: null,
    duration_text: '31:29',
    published_at: '2026-12-05T12:00:00.000Z',
    is_example: false,
  },
  {
    id: 'harpa-louvores-antigos-letra',
    church_id: null,
    kind: 'video',
    title: 'Os Melhores Hinos da Harpa Cristã | Louvores Antigos | Letra na Tela',
    description:
      'Hinos antigos da Harpa Cristã com letra na tela — deixe a TV rodando.',
    media_url: 'https://www.youtube.com/watch?v=9CPo0xRHFyk',
    thumbnail_url: null,
    duration_text: '26:39',
    published_at: '2026-12-05T12:00:00.000Z',
    is_example: false,
  },
  // Hinos avulsos (com letra)
  {
    id: 'harpa-303-precisamos-de-jesus',
    church_id: null,
    kind: 'video',
    title: 'Hino 303 – "Precisamos de Jesus!"',
    description: 'Hino 303 da Harpa Cristã, com letra.',
    media_url: 'https://www.youtube.com/watch?v=PwiPT2cpWJ8',
    thumbnail_url: null,
    duration_text: '3:13',
    published_at: '2026-12-05T12:00:00.000Z',
    is_example: false,
  },
  {
    id: 'harpa-184-meu-jesus',
    church_id: null,
    kind: 'video',
    title: 'Hino 184 – "Meu Jesus, Meu Jesus"',
    description: 'Hino 184 da Harpa Cristã, com letra.',
    media_url: 'https://www.youtube.com/watch?v=0xNwCzjhihs',
    thumbnail_url: null,
    duration_text: '3:37',
    published_at: '2026-12-05T12:00:00.000Z',
    is_example: false,
  },
  {
    id: 'harpa-597-gracas-dou',
    church_id: null,
    kind: 'video',
    title: 'Hino 597 – "Graças Dou"',
    description: 'Hino 597 da Harpa Cristã, com letra.',
    media_url: 'https://www.youtube.com/watch?v=LHmH5PxwGTA',
    thumbnail_url: null,
    duration_text: '2:49',
    published_at: '2026-12-05T12:00:00.000Z',
    is_example: false,
  },
  {
    id: 'harpa-392-peregrinos-somos',
    church_id: null,
    kind: 'video',
    title: 'Hino 392 – "Peregrinos Somos"',
    description: 'Hino 392 da Harpa Cristã, com letra.',
    media_url: 'https://www.youtube.com/watch?v=GqArTbPwiGU',
    thumbnail_url: null,
    duration_text: '4:48',
    published_at: '2026-12-05T12:00:00.000Z',
    is_example: false,
  },
  {
    id: 'harpa-351-felicidade-da-salvacao',
    church_id: null,
    kind: 'video',
    title: 'Hino 351 – "A Felicidade da Salvação"',
    description: 'Hino 351 da Harpa Cristã, com letra.',
    media_url: 'https://www.youtube.com/watch?v=i4gPUMDnajM',
    thumbnail_url: null,
    duration_text: '4:51',
    published_at: '2026-12-05T12:00:00.000Z',
    is_example: false,
  },
  {
    id: 'harpa-279-ali-quero-ir',
    church_id: null,
    kind: 'video',
    title: 'Hino 279 – "Ali Quero Ir, e Tu?"',
    description: 'Hino 279 da Harpa Cristã, com letra.',
    media_url: 'https://www.youtube.com/watch?v=85MIIXUzomc',
    thumbnail_url: null,
    duration_text: '3:45',
    published_at: '2026-12-05T12:00:00.000Z',
    is_example: false,
  },
  {
    id: 'harpa-526-grandioso-es-tu',
    church_id: null,
    kind: 'video',
    title: 'Hino 526 – "Grandioso És Tu"',
    description: 'Hino 526 da Harpa Cristã, com letra.',
    media_url: 'https://www.youtube.com/watch?v=QPAM6-TKKrQ',
    thumbnail_url: null,
    duration_text: '6:12',
    published_at: '2026-12-05T12:00:00.000Z',
    is_example: false,
  },
];

export const EXAMPLE_AUDIOS: MediaItem[] = [
  {
    id: 'ex-audio-1',
    church_id: null,
    kind: 'audio',
    title: 'Áudio de exemplo — Devocional da manhã',
    description:
      'Exemplo de programa gravado para a rádio. Troque pelo áudio da sua igreja no painel.',
    media_url: SAMPLE_AUDIO_1,
    thumbnail_url: null,
    duration_text: '6 min',
    published_at: '2026-12-04T08:00:00.000Z',
    is_example: true,
  },
  {
    id: 'ex-audio-2',
    church_id: null,
    kind: 'audio',
    title: 'Áudio de exemplo — Louvores e adoração',
    description:
      'Exemplo de programa musical gravado. Cadastre os áudios da sua igreja no painel.',
    media_url: SAMPLE_AUDIO_2,
    thumbnail_url: null,
    duration_text: '7 min',
    published_at: '2026-12-03T08:00:00.000Z',
    is_example: true,
  },
];

export const EXAMPLE_EPISODES: PodcastEpisode[] = [
  {
    id: 'portal-devocional-1',
    church_id: null,
    title: 'Devocional do Dia — Não temas (Isaías 41:10)',
    description:
      'O devocional diário do Reino360 em áudio: uma palavra de fé e uma oração para começar o dia. Novo devocional todo dia às 06:00, na página inicial do portal.',
    media_url:
      'https://hdquodtijtlcesrbnnpu.supabase.co/storage/v1/object/public/devocionais/devocional-1-audio.mp3',
    media_kind: 'audio',
    duration_seconds: 60,
    published_at: '2026-12-05T09:00:00.000Z',
    is_example: false,
  },
  {
    id: 'ex-ep-1',
    church_id: null,
    title: 'Episódio de exemplo — Fé em tempos difíceis',
    description:
      'Episódio de exemplo (áudio). Grave o seu no estúdio abaixo ou cadastre o link do episódio da sua igreja.',
    media_url: SAMPLE_AUDIO_1,
    media_kind: 'audio',
    duration_seconds: 372,
    published_at: '2026-12-04T09:00:00.000Z',
    is_example: true,
  },
  {
    id: 'ex-ep-2',
    church_id: null,
    title: 'Episódio de exemplo — Família no altar (com vídeo)',
    description:
      'Episódio de exemplo (vídeo). O podcast pode ser só áudio ou áudio com vídeo.',
    media_url: SAMPLE_VIDEO_1,
    media_kind: 'video',
    duration_seconds: 596,
    published_at: '2026-12-02T09:00:00.000Z',
    is_example: true,
  },
];

// ---------- Carregamento do Supabase ----------
// Se o banco não estiver configurado, a tabela ainda não existir ou não
// houver conteúdo, devolve os exemplos acima para a página já funcionar.

export async function loadChannel(
  kind: 'tv' | 'radio',
  churchId: string | null = null,
): Promise<MediaChannel | null> {
  if (!isSupabaseConfigured()) return null;
  const { data, error } = await getSupabase()
    .from('media_channels')
    .select('*')
    .eq('kind', kind)
    .is('church_id', churchId)
    .maybeSingle();
  if (error || !data) return null;
  return data as MediaChannel;
}

// ---------- AO VIVO AGORA (página inicial) ----------
// Igrejas com o canal de TV ligado (kind='tv', is_live=true), com o nome,
// o slug e a cidade da igreja resolvidos. O canal do portal (church_id
// null) aparece como "Reino360" e leva para /tv. A leitura é pública:
// media_channels e churches já têm política de leitura pública no banco
// (migrations 001 e schema principal), então o visitante sem login vê.
export interface LiveTvChannel {
  channel: MediaChannel;
  churchName: string;
  churchSlug: string | null;
  churchCity: string | null;
}

export async function loadLiveTvChannels(): Promise<LiveTvChannel[]> {
  if (!isSupabaseConfigured()) return [];
  const { data, error } = await getSupabase()
    .from('media_channels')
    .select('*')
    .eq('kind', 'tv')
    .eq('is_live', true)
    .order('updated_at', { ascending: false });
  if (error || !data) return [];
  const channels = data as MediaChannel[];
  const churches = await listChurches();
  const byId = new Map(churches.map((c) => [c.id, c]));
  const lives: LiveTvChannel[] = [];
  for (const channel of channels) {
    if (!channel.church_id) {
      lives.push({
        channel,
        churchName: 'Reino360',
        churchSlug: null,
        churchCity: null,
      });
      continue;
    }
    const church = byId.get(channel.church_id);
    if (!church) continue;
    lives.push({
      channel,
      churchName: church.name,
      churchSlug: church.slug,
      churchCity: church.city,
    });
  }
  return lives;
}

export async function loadMediaItems(
  kind: 'video' | 'audio',
  churchId: string | null = null,
): Promise<MediaItem[]> {
  const examples = kind === 'video' ? EXAMPLE_VIDEOS : EXAMPLE_AUDIOS;
  if (!isSupabaseConfigured()) return examples;
  const { data, error } = await getSupabase()
    .from('media_items')
    .select('*')
    .eq('kind', kind)
    .is('church_id', churchId)
    .order('published_at', { ascending: false });
  if (error || !data || data.length === 0) return examples;
  return data as MediaItem[];
}

export async function loadPodcastEpisodes(
  churchId: string | null = null,
): Promise<PodcastEpisode[]> {
  if (!isSupabaseConfigured()) return EXAMPLE_EPISODES;
  const { data, error } = await getSupabase()
    .from('podcast_episodes')
    .select('*')
    .is('church_id', churchId)
    .order('published_at', { ascending: false });
  if (error || !data || data.length === 0) return EXAMPLE_EPISODES;
  return data as PodcastEpisode[];
}

// Episódios gravados no estúdio ficam salvos só neste navegador
// (localStorage), até o upload para a nuvem ser configurado.
const LOCAL_EPISODES_KEY = 'reino360_podcast_episodes';

export interface LocalEpisode {
  id: string;
  title: string;
  description: string;
  media_kind: 'audio' | 'video';
  duration_seconds: number;
  published_at: string;
}

export function loadLocalEpisodes(): LocalEpisode[] {
  try {
    const raw = localStorage.getItem(LOCAL_EPISODES_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as LocalEpisode[];
  } catch {
    return [];
  }
}

export function saveLocalEpisode(ep: LocalEpisode): LocalEpisode[] {
  const list = [ep, ...loadLocalEpisodes()];
  try {
    localStorage.setItem(LOCAL_EPISODES_KEY, JSON.stringify(list));
  } catch {
    // armazenamento cheio ou indisponível: segue só em memória
  }
  return list;
}

export function removeLocalEpisode(id: string): LocalEpisode[] {
  const list = loadLocalEpisodes().filter((e) => e.id !== id);
  try {
    localStorage.setItem(LOCAL_EPISODES_KEY, JSON.stringify(list));
  } catch {
    // ignora
  }
  return list;
}
