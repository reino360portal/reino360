export type ChurchPlan = 'pro' | 'master';

export type ChurchTipo = 'igreja' | 'associacao';

export interface Church {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  city: string | null;
  state: string | null;
  address: string | null;
  description: string | null;
  plan: ChurchPlan;
  plan_status: 'ativa' | 'pendente' | 'cancelada';
  tipo?: ChurchTipo;
  created_at: string;
}

export interface Member {
  id: string;
  church_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  birth_date: string | null;
  role: string | null;
  active: boolean;
  created_at: string;
}

export interface Visitor {
  id: string;
  church_id: string;
  name: string;
  phone: string | null;
  first_visit: string | null;
  stage: string;
  notes: string | null;
  created_at: string;
}

export interface PrayerRequest {
  id: string;
  church_id: string;
  author_name: string | null;
  title: string;
  content: string;
  is_public: boolean;
  answered: boolean;
  created_at: string;
}

// Pedidos de aconselhamento pastoral (confidenciais): qualquer visitante
// envia para a igreja que escolher; só o dono daquela igreja vê e responde.
export interface CounselingRequest {
  id: string;
  church_id: string;
  nome: string | null;
  contato: string | null;
  assunto: string;
  mensagem: string;
  respondido: boolean;
  created_at: string;
}

export interface Escala {
  id: string;
  church_id: string;
  member_id: string | null;
  member_name: string;
  funcao: string;
  data: string;
  horario: string | null;
  culto: string | null;
  created_at: string;
}

// Amigos da Igreja: contatos em evangelização, lista separada do rol de membros.
export interface ChurchFriend {
  id: string;
  church_id: string;
  name: string;
  phone: string | null;
  invited_by: string | null;
  notes: string | null;
  created_at: string;
}

export interface ChurchEvent {
  id: string;
  church_id: string;
  title: string;
  description: string | null;
  starts_at: string;
  location: string | null;
  is_public: boolean;
}

export interface Sermon {
  id: string;
  church_id: string;
  title: string;
  preacher: string | null;
  bible_reference: string | null;
  content: string | null;
  video_url: string | null;
  preached_at: string | null;
}

export interface FinanceEntry {
  id: string;
  church_id: string;
  kind: 'dizimo' | 'oferta' | 'despesa';
  amount: number;
  description: string | null;
  entry_date: string;
}

// TV e Rádio ao vivo: configuração da transmissão por igreja.
// church_id null = canal do portal (Reino360).
// spotify_playlist_url: playlist de louvor do Spotify da rádio
// (link open.spotify.com/playlist/ID ou o ID direto).
// youtube_music_url: vídeo/playlist de louvor do YouTube da rádio
// (link watch?v=, youtu.be ou o ID direto) — músicas inteiras.
export interface MediaChannel {
  id: string;
  church_id: string | null;
  kind: 'tv' | 'radio';
  title: string | null;
  live_url: string | null;
  spotify_playlist_url: string | null;
  youtube_music_url: string | null;
  is_live: boolean;
  created_at: string;
  updated_at: string;
}

// Vídeos e áudios gravados (TV e Rádio).
export interface MediaItem {
  id: string;
  church_id: string | null;
  kind: 'video' | 'audio';
  title: string;
  description: string | null;
  media_url: string;
  thumbnail_url: string | null;
  duration_text: string | null;
  published_at: string | null;
  is_example: boolean;
}

// Episódios de podcast (áudio ou vídeo).
export interface PodcastEpisode {
  id: string;
  church_id: string | null;
  title: string;
  description: string | null;
  media_url: string;
  media_kind: 'audio' | 'video';
  duration_seconds: number | null;
  published_at: string | null;
  is_example: boolean;
}

export interface Message {
  id: string;
  church_id: string | null;
  scope: 'comunidade' | 'interno';
  author_name: string;
  content: string;
  created_at: string;
}

// Notícias das igrejas: a igreja publica no painel (aba Notícias) e
// qualquer visitante lê no portal (/noticias).
export interface NewsItem {
  id: string;
  church_id: string;
  title: string;
  summary: string | null;
  content: string | null;
  source_url: string | null;
  published_at: string;
  created_at: string;
}

export const PLANS: Record<
  ChurchPlan,
  { name: string; price: string; price_en: string; blurb: string; blurb_en: string; features: string[]; features_en: string[] }
> = {
  pro: {
    name: 'Pro',
    price: 'R$ 29,99/mês',
    price_en: 'R$ 29.99/month',
    blurb: 'Para a igreja criar sua página e usar o painel completo.',
    blurb_en: 'For the church to create its page and use the full dashboard.',
    features: [
      'Página pública da igreja no portal',
      'Membros, visitantes e discipulado',
      'Pedidos de oração e mural de avisos',
      'Agenda e eventos',
      'Finanças de dízimos e ofertas',
    ],
    features_en: [
      'Public church page on the portal',
      'Members, visitors and discipleship',
      'Prayer requests and notice board',
      'Schedule and events',
      'Tithe and offering finances',
    ],
  },
  master: {
    name: 'Master',
    price: 'R$ 59,99/mês',
    price_en: 'R$ 59.99/month',
    blurb: 'Tudo do Pro, mais biblioteca de sermões e assistente pastoral com IA.',
    blurb_en: 'Everything in Pro, plus the sermon library and the pastoral AI assistant.',
    features: [
      'Tudo do plano Pro',
      'Biblioteca de sermões',
      'Assistente pastoral com IA',
      'Chat interno da igreja',
      'Relatórios e gráficos mensais',
    ],
    features_en: [
      'Everything in the Pro plan',
      'Sermon library',
      'Pastoral AI assistant',
      'Internal church chat',
      'Monthly reports and charts',
    ],
  },
};

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
