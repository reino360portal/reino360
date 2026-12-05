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
  'LOUVORES GOSPEL 2026 — 1h30 de Adoração';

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
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
const SAMPLE_VIDEO_2 =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4';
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
    duration_text: '10 min',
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
    duration_text: '11 min',
    published_at: '2026-12-03T10:00:00.000Z',
    is_example: true,
  },
];

// Reels do Instagram do Pr WLenz (@prwlenz) — vídeos do portal, não são
// exemplos: aparecem na TV para todos os visitantes, com ou sem ?igreja=.
// Tocam pelo embed oficial do Instagram (sem URLs assinadas, que expiram).
export const PORTAL_VIDEOS: MediaItem[] = [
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
