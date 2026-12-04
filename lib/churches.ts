import { getSupabase, isSupabaseConfigured } from './supabase';
import type { Church, ChurchEvent } from './types';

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
