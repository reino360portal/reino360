import { getSupabase, isSupabaseConfigured } from './supabase';
import type { Church, ChurchEvent, NewsItem } from './types';

export async function listChurches(): Promise<Church[]> {
  if (!isSupabaseConfigured()) return [];
  const { data, error } = await getSupabase()
    .from('churches')
    .select('*')
    .order('name');
  if (error || !data) return [];
  return data as Church[];
}

export async function getChurchBySlug(slug: string): Promise<Church | null> {
  if (!isSupabaseConfigured()) return null;
  const { data, error } = await getSupabase()
    .from('churches')
    .select('*')
    .eq('slug', slug)
    .single();
  if (error || !data) return null;
  return data as Church;
}

export async function listPublicEvents(churchId: string): Promise<ChurchEvent[]> {
  if (!isSupabaseConfigured()) return [];
  const { data, error } = await getSupabase()
    .from('events')
    .select('*')
    .eq('church_id', churchId)
    .eq('is_public', true)
    .order('starts_at');
  if (error || !data) return [];
  return data as ChurchEvent[];
}

// Eventos públicos de todas as igrejas, do mais próximo para o mais
// distante. Retorna junto o nome da igreja de cada evento. A política RLS
// "public read public events" (schema.sql) já permite a leitura pública
// de eventos com is_public = true.
export interface PublicEvent extends ChurchEvent {
  church_name: string | null;
}

export async function listAllPublicEvents(): Promise<PublicEvent[]> {
  if (!isSupabaseConfigured()) return [];
  const sb = getSupabase();
  const now = new Date().toISOString();
  const { data, error } = await sb
    .from('events')
    .select('*')
    .eq('is_public', true)
    .gte('starts_at', now)
    .order('starts_at');
  if (error || !data) return [];
  const churches = await listChurches();
  const nameById = new Map(churches.map((c) => [c.id, c.name]));
  return (data as ChurchEvent[]).map((ev) => ({
    ...ev,
    church_name: nameById.get(ev.church_id) ?? null,
  }));
}

// Notícias públicas de todas as igrejas, da mais recente para a mais
// antiga. Retorna junto o nome da igreja de cada notícia. A política RLS
// "public read news" (migration 006) já permite a leitura pública.
export interface PublicNewsItem extends NewsItem {
  church_name: string | null;
}

export async function listAllPublicNews(): Promise<PublicNewsItem[]> {
  if (!isSupabaseConfigured()) return [];
  const sb = getSupabase();
  const { data, error } = await sb
    .from('news')
    .select('*')
    .order('published_at', { ascending: false });
  if (error || !data) return [];
  const churches = await listChurches();
  const nameById = new Map(churches.map((c) => [c.id, c.name]));
  return (data as NewsItem[]).map((n) => ({
    ...n,
    church_name: nameById.get(n.church_id) ?? null,
  }));
}

export async function getPublicNewsById(id: string): Promise<PublicNewsItem | null> {
  if (!isSupabaseConfigured()) return null;
  const sb = getSupabase();
  const { data, error } = await sb
    .from('news')
    .select('*')
    .eq('id', id)
    .single();
  if (error || !data) return null;
  const item = data as NewsItem;
  const churches = await listChurches();
  const nameById = new Map(churches.map((c) => [c.id, c.name]));
  return { ...item, church_name: nameById.get(item.church_id) ?? null };
}
