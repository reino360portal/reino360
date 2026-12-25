'use client';

import { useEffect, useMemo, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { getVersiculoDoDia } from '../../lib/versiculo-do-dia';
import { linkWhatsApp, mensagemAviso, mensagemVersiculoDoDia, normalizarTelefoneWaMe } from '../../lib/enviar';
import { formatBRL, PLANS, type Church, type CounselingRequest, type FinanceEntry, type MediaChannel, type MediaItem, type Member, type NewsItem, type PodcastEpisode, type PrayerRequest, type Sermon, type Visitor, type ChurchEvent, type Escala, type ChurchFriend } from '../../lib/types';
import PagamentoAutomaticoAsaas from '../../components/PagamentoAutomaticoAsaas';
import { useLang } from '../../lib/i18n';

type Tab = 'resumo' | 'membros' | 'visitantes' | 'amigos' | 'oracoes' | 'aconselhamento' | 'eventos' | 'escala' | 'agenda' | 'sermoes' | 'financas' | 'mural' | 'noticias' | 'enviar' | 'chat' | 'ia' | 'midia';

const TABS: { id: Tab; key: string }[] = [
  { id: 'resumo', key: 'painel.tab.resumo' },
  { id: 'membros', key: 'painel.tab.membros' },
  { id: 'visitantes', key: 'painel.tab.visitantes' },
  { id: 'amigos', key: 'painel.tab.amigos' },
  { id: 'oracoes', key: 'painel.tab.oracoes' },
  { id: 'aconselhamento', key: 'painel.tab.aconselhamento' },
  { id: 'eventos', key: 'painel.tab.eventos' },
  { id: 'escala', key: 'painel.tab.escala' },
  { id: 'agenda', key: 'painel.tab.agenda' },
  { id: 'sermoes', key: 'painel.tab.sermoes' },
  { id: 'financas', key: 'painel.tab.financas' },
  { id: 'mural', key: 'painel.tab.mural' },
  { id: 'noticias', key: 'painel.tab.noticias' },
  { id: 'enviar', key: 'painel.tab.enviar' },
  { id: 'chat', key: 'painel.tab.chat' },
  { id: 'ia', key: 'painel.tab.ia' },
  { id: 'midia', key: 'painel.tab.midia' },
];

export default function PainelPage() {
  const { lang, t } = useLang();
  const locale = lang === 'en' ? 'en-US' : 'pt-BR';
  const [churches, setChurches] = useState<Church[]>([]);
  const [churchId, setChurchId] = useState('');
  const [tab, setTab] = useState<Tab>('resumo');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [members, setMembers] = useState<Member[]>([]);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [friends, setFriends] = useState<ChurchFriend[]>([]);
  const [prayers, setPrayers] = useState<PrayerRequest[]>([]);
  const [counseling, setCounseling] = useState<CounselingRequest[]>([]);
  const [events, setEvents] = useState<ChurchEvent[]>([]);
  const [escalas, setEscalas] = useState<Escala[]>([]);
  const [escalaMemberId, setEscalaMemberId] = useState('');
  const [escalaFuncao, setEscalaFuncao] = useState('');
  const [escalaData, setEscalaData] = useState('');
  const [escalaHora, setEscalaHora] = useState('');
  const [escalaCulto, setEscalaCulto] = useState('');
  const [agendaModo, setAgendaModo] = useState<'mes' | 'ano'>('mes');
  const [agendaRef, setAgendaRef] = useState(() => new Date());
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [finance, setFinance] = useState<FinanceEntry[]>([]);
  const [announcements, setAnnouncements] = useState<{ id: string; title: string; content: string }[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [chatMessages, setChatMessages] = useState<{ id: string; author_name: string; content: string; created_at: string }[]>([]);
  const [channels, setChannels] = useState<MediaChannel[]>([]);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [podcastEps, setPodcastEps] = useState<PodcastEpisode[]>([]);

  // formulários simples
  const [memberName, setMemberName] = useState('');
  const [memberPhone, setMemberPhone] = useState('');
  const [memberBirth, setMemberBirth] = useState('');
  const [copiado, setCopiado] = useState('');
  const [visitorName, setVisitorName] = useState('');
  const [friendName, setFriendName] = useState('');
  const [friendPhone, setFriendPhone] = useState('');
  const [friendInvitedBy, setFriendInvitedBy] = useState('');
  const [friendNotes, setFriendNotes] = useState('');
  const [prayerTitle, setPrayerTitle] = useState('');
  const [prayerContent, setPrayerContent] = useState('');
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [sermonTitle, setSermonTitle] = useState('');
  const [financeKind, setFinanceKind] = useState<'dizimo' | 'oferta' | 'despesa'>('oferta');
  const [financeAmount, setFinanceAmount] = useState('');
  const [financeDesc, setFinanceDesc] = useState('');
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [newsTitle, setNewsTitle] = useState('');
  const [newsSummary, setNewsSummary] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsSourceUrl, setNewsSourceUrl] = useState('');
  const [chatName, setChatName] = useState('');
  const [chatContent, setChatContent] = useState('');
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');

  // TV, Rádio e Podcast
  const [tvTitle, setTvTitle] = useState('');
  const [tvLiveUrl, setTvLiveUrl] = useState('');
  const [tvIsLive, setTvIsLive] = useState(false);
  const [radioTitle, setRadioTitle] = useState('');
  const [radioStreamUrl, setRadioStreamUrl] = useState('');
  const [radioSpotifyUrl, setRadioSpotifyUrl] = useState('');
  const [radioYoutubeMusicUrl, setRadioYoutubeMusicUrl] = useState('');
  const [radioIsLive, setRadioIsLive] = useState(false);
  const [itemTitle, setItemTitle] = useState('');
  const [itemDesc, setItemDesc] = useState('');
  const [itemUrl, setItemUrl] = useState('');
  const [itemKind, setItemKind] = useState<'video' | 'audio'>('video');
  const [epTitle, setEpTitle] = useState('');
  const [epDesc, setEpDesc] = useState('');
  const [epUrl, setEpUrl] = useState('');
  const [epKind, setEpKind] = useState<'audio' | 'video'>('audio');

  const church = churches.find((c) => c.id === churchId);

  // Versículo do dia e mensagem pronta para enviar aos membros.
  const versiculoHoje = useMemo(() => getVersiculoDoDia(new Date()), []);
  const mensagemVersiculo = useMemo(
    () => (church ? mensagemVersiculoDoDia(church.name) : ''),
    [church],
  );

  // Copia a mensagem pronta para a área de transferência e mostra
  // a confirmação por alguns segundos.
  async function copiarMensagem(texto: string, chave: string) {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(chave);
      setTimeout(() => setCopiado(''), 3000);
    } catch {
      setError(t('painel.erroCopiar'));
    }
  }

  async function loadAll(id: string) {
    const sb = getSupabase();
    const [m, v, p, co, e, s, f, a, nw, cm, ch, mi, pe, es, fr] = await Promise.all([
      sb.from('members').select('*').eq('church_id', id).order('name'),
      sb.from('visitors').select('*').eq('church_id', id).order('created_at', { ascending: false }),
      sb.from('prayer_requests').select('*').eq('church_id', id).order('created_at', { ascending: false }),
      sb.from('counseling_requests').select('*').eq('church_id', id).order('created_at', { ascending: false }),
      sb.from('events').select('*').eq('church_id', id).order('starts_at'),
      sb.from('sermons').select('*').eq('church_id', id).order('created_at', { ascending: false }),
      sb.from('finance_entries').select('*').eq('church_id', id).order('entry_date', { ascending: false }),
      sb.from('announcements').select('*').eq('church_id', id).order('created_at', { ascending: false }),
      sb.from('news').select('*').eq('church_id', id).order('published_at', { ascending: false }),
      sb.from('messages').select('*').eq('church_id', id).eq('scope', 'interno').order('created_at', { ascending: false }).limit(50),
      sb.from('media_channels').select('*').eq('church_id', id),
      sb.from('media_items').select('*').eq('church_id', id).order('created_at', { ascending: false }),
      sb.from('podcast_episodes').select('*').eq('church_id', id).order('created_at', { ascending: false }),
      sb.from('escalas').select('*').eq('church_id', id).order('data'),
      sb.from('church_friends').select('*').eq('church_id', id).order('name'),
    ]);
    if (es.data) setEscalas(es.data as Escala[]);
    if (fr.data) setFriends(fr.data as ChurchFriend[]);
    if (m.data) setMembers(m.data as Member[]);
    if (v.data) setVisitors(v.data as Visitor[]);
    if (p.data) setPrayers(p.data as PrayerRequest[]);
    if (co.data) setCounseling(co.data as CounselingRequest[]);
    if (e.data) setEvents(e.data as ChurchEvent[]);
    if (s.data) setSermons(s.data as Sermon[]);
    if (f.data) setFinance(f.data as FinanceEntry[]);
    if (a.data) setAnnouncements(a.data);
    if (nw.data) setNews(nw.data as NewsItem[]);
    if (cm.data) setChatMessages(cm.data);
    if (ch.data) {
      setChannels(ch.data as MediaChannel[]);
      const tv = (ch.data as MediaChannel[]).find((c) => c.kind === 'tv');
      const radio = (ch.data as MediaChannel[]).find((c) => c.kind === 'radio');
      if (tv) { setTvTitle(tv.title || ''); setTvLiveUrl(tv.live_url || ''); setTvIsLive(tv.is_live); }
      if (radio) { setRadioTitle(radio.title || ''); setRadioStreamUrl(radio.live_url || ''); setRadioSpotifyUrl(radio.spotify_playlist_url || ''); setRadioYoutubeMusicUrl(radio.youtube_music_url || ''); setRadioIsLive(radio.is_live); }
    }
    if (mi.data) setMediaItems(mi.data as MediaItem[]);
    if (pe.data) setPodcastEps(pe.data as PodcastEpisode[]);
  }

  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured()) return;
      const sb = getSupabase();
      const { data: userData } = await sb.auth.getUser();
      if (!userData.user) {
        setError(t('painel.erroEntrar'));
        return;
      }
      const { data } = await sb.from('churches').select('*').eq('owner_id', userData.user.id).order('name');
      if (data && data.length > 0) {
        setChurches(data as Church[]);
        setChurchId(data[0].id);
        loadAll(data[0].id);
      } else {
        setError(t('painel.erroSemIgreja'));
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (churchId) loadAll(churchId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [churchId]);

  const parabensLink = (m: Member) => {
    const digits = (m.phone || '').replace(/\D/g, '');
    if (digits.length < 10 || !church) return null;
    const primeiroNome = m.name.split(' ')[0];
    const msg = `🎂 Feliz aniversário, ${primeiroNome}! A ${church.name} parabeniza você por mais um ano de vida. Que Deus abençoe grandemente o seu novo ano! 🙏`;
    return `https://wa.me/55${digits}?text=${encodeURIComponent(msg)}`;
  };
  const gerarCartao = (m: Member) => {
    if (!church) return;
    const canvas = document.createElement('canvas');
    canvas.width = 1080; canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
    grad.addColorStop(0, '#0b2a6b'); grad.addColorStop(0.55, '#1450b4'); grad.addColorStop(1, '#3a7bd5');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 1080, 1080);
    const cores = ['#ffc61a', '#ffffff', '#7ee0ff', '#ff6b9d', '#ffd166'];
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = cores[i % cores.length];
      ctx.globalAlpha = 0.45 + ((i * 37) % 50) / 100;
      const x = (i * 173) % 1080, y = (i * 269) % 1080;
      if (i % 3 === 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(i); ctx.fillRect(-12, -4, 24, 8); ctx.restore(); }
      else { ctx.beginPath(); ctx.arc(x, y, 4 + (i % 4) * 3, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    // varal de bandeirinhas no topo
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(30, 46);
    ctx.quadraticCurveTo(540, 156, 1050, 46); ctx.stroke();
    for (let i = 0; i < 9; i++) {
      const t0 = (i + 0.5) / 9;
      const x = (1 - t0) * (1 - t0) * 30 + 2 * (1 - t0) * t0 * 540 + t0 * t0 * 1050;
      const y = (1 - t0) * (1 - t0) * 46 + 2 * (1 - t0) * t0 * 156 + t0 * t0 * 46;
      ctx.fillStyle = cores[i % cores.length];
      ctx.beginPath(); ctx.moveTo(x - 34, y); ctx.lineTo(x + 34, y); ctx.lineTo(x, y + 58); ctx.closePath(); ctx.fill();
    }
    // balões laterais
    const balao = (x: number, y: number, cor: string) => {
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x, y + 78);
      ctx.bezierCurveTo(x - 18, y + 130, x + 18, y + 180, x, y + 235); ctx.stroke();
      ctx.fillStyle = cor;
      ctx.beginPath(); ctx.ellipse(x, y, 56, 72, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - 10, y + 70); ctx.lineTo(x + 10, y + 70); ctx.lineTo(x, y + 88); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath(); ctx.ellipse(x - 20, y - 24, 14, 22, -0.5, 0, Math.PI * 2); ctx.fill();
    };
    balao(120, 330, '#ff6b9d'); balao(196, 430, '#ffc61a');
    balao(960, 330, '#7ee0ff'); balao(884, 430, '#ff6b9d');
    // brilhos de 4 pontas
    const brilho = (x: number, y: number, r: number, cor: string) => {
      ctx.fillStyle = cor;
      ctx.beginPath();
      ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
    };
    brilho(300, 255, 22, '#ffd166'); brilho(790, 235, 18, '#ffffff'); brilho(255, 650, 16, '#ffffff'); brilho(835, 665, 20, '#ffd166');
    ctx.strokeStyle = '#ffc61a'; ctx.lineWidth = 8;
    ctx.strokeRect(28, 28, 1024, 1024);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffc61a';
    ctx.font = 'bold 52px sans-serif';
    ctx.fillText('FELIZ ANIVERSÁRIO', 540, 228);
    ctx.fillStyle = '#ffffff';
    const primeiroNome = m.name.split(' ')[0];
    const nomeCurto = m.name.split(' ').length > 1 ? `${primeiroNome} ${m.name.split(' ').slice(-1)[0]}` : primeiroNome;
    ctx.font = 'bold 96px sans-serif';
    ctx.fillText(nomeCurto, 540, 480, 940);
    if (m.birth_date) {
      const idade = new Date().getFullYear() - Number(m.birth_date.slice(0, 4));
      if (idade > 0 && idade < 120) {
        ctx.fillStyle = '#ffc61a';
        const txt = `${idade} ANOS`;
        ctx.font = 'bold 64px sans-serif';
        const w = ctx.measureText(txt).width + 70;
        ctx.beginPath();
        ctx.roundRect(540 - w / 2, 545, w, 105, 18);
        ctx.fill();
        ctx.fillStyle = '#0b2a6b';
        ctx.fillText(txt, 540, 620);
      }
    }
    ctx.fillStyle = '#fdf6d8';
    ctx.font = 'italic 42px sans-serif';
    ctx.fillText('"O Senhor te abençoe e te guarde."', 540, 730, 940);
    ctx.fillStyle = '#dbe7ff';
    ctx.font = '30px sans-serif';
    ctx.fillText('Números 6:24', 540, 778);
    // bolo com velas
    ctx.fillStyle = '#ff6b9d'; ctx.fillRect(430, 923, 220, 52);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(430, 923, 220, 12);
    ctx.fillStyle = '#7ee0ff'; ctx.fillRect(462, 875, 156, 48);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(462, 875, 156, 10);
    [-52, 0, 52].forEach((dx) => {
      ctx.fillStyle = '#ffd166'; ctx.fillRect(540 + dx - 5, 837, 10, 38);
      ctx.fillStyle = '#ff9f1a';
      ctx.beginPath(); ctx.ellipse(540 + dx, 825, 8, 13, 0, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(church.name, 540, 1022, 940);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cartao-aniversario-${primeiroNome.toLowerCase()}.png`;
      a.click();
      URL.revokeObjectURL(url);
    });
  };
  const escalaLink = (e: Escala) => {
    const membro = members.find((mm) => mm.id === e.member_id) || members.find((mm) => mm.name === e.member_name);
    const digits = (membro?.phone || '').replace(/\D/g, '');
    if (digits.length < 10 || !church) return null;
    const primeiroNome = e.member_name.split(' ')[0];
    const dataBR = `${e.data.slice(8, 10)}/${e.data.slice(5, 7)}/${e.data.slice(0, 4)}`;
    const msg = `📋 Escala da ${church.name}: Olá, ${primeiroNome}! Você está escalado(a) para ${e.funcao} no dia ${dataBR}${e.horario ? ` às ${e.horario}` : ''}${e.culto ? ` — ${e.culto}` : ''}. Deus abençoe o seu serviço! 🙏`;
    return `https://wa.me/55${digits}?text=${encodeURIComponent(msg)}`;
  };
  const amigoLink = (f: ChurchFriend) => {
    const digits = (f.phone || '').replace(/\D/g, '');
    if (digits.length < 10 || !church) return null;
    const primeiroNome = f.name.split(' ')[0];
    const msg = `Olá, ${primeiroNome}! 🙏 Aqui é da ${church.name}. Queremos te deixar um convite especial para estar conosco em um dos nossos cultos. Será uma alegria te receber! Deus te abençoe!`;
    return `https://wa.me/55${digits}?text=${encodeURIComponent(msg)}`;
  };
  const agendaItens = useMemo(() => {
    const itens: { quando: Date; titulo: string; detalhe: string }[] = [];
    events.forEach((ev) => itens.push({ quando: new Date(ev.starts_at), titulo: ev.title, detalhe: '📅' }));
    escalas.forEach((e) => {
      const [ano, mes, dia] = e.data.split('-').map(Number);
      itens.push({ quando: new Date(ano, (mes || 1) - 1, dia || 1), titulo: `${e.member_name} — ${e.funcao}`, detalhe: `📋${e.culto ? ` ${e.culto}` : ''}${e.horario ? ` · ${e.horario}` : ''}` });
    });
    return itens.sort((a, b) => a.quando.getTime() - b.quando.getTime());
  }, [events, escalas]);

  const aniversariantesMes = useMemo(() => {
    const agora = new Date();
    const mes = agora.getMonth() + 1;
    const diaHoje = agora.getDate();
    return members
      .filter((m) => m.birth_date && Number(m.birth_date.slice(5, 7)) === mes)
      .sort((a, b) => Number(a.birth_date!.slice(8, 10)) - Number(b.birth_date!.slice(8, 10)))
      .map((m) => ({ m, dia: Number(m.birth_date!.slice(8, 10)), hoje: Number(m.birth_date!.slice(8, 10)) === diaHoje }));
  }, [members]);

  const totals = useMemo(() => {
    const sum = (kind: string) => finance.filter((f) => f.kind === kind).reduce((a, f) => a + Number(f.amount), 0);
    const income = sum('dizimo') + sum('oferta');
    const expenses = sum('despesa');
    return { dizimos: sum('dizimo'), ofertas: sum('oferta'), despesas: expenses, saldo: income - expenses };
  }, [finance]);

  const monthly = useMemo(() => {
    const map = new Map<string, number>();
    finance.forEach((f) => {
      const key = f.entry_date.slice(0, 7);
      const sign = f.kind === 'despesa' ? -1 : 1;
      map.set(key, (map.get(key) || 0) + sign * Number(f.amount));
    });
    return [...map.entries()].sort().slice(-6);
  }, [finance]);

  async function insert(table: string, row: Record<string, unknown>) {
    setError('');
    setNotice('');
    const { error: err } = await getSupabase().from(table).insert({ ...row, church_id: churchId });
    if (err) setError(err.message);
    else {
      setNotice(t('painel.salvo'));
      loadAll(churchId);
    }
  }

  // TV / Rádio ao vivo: cria o canal da igreja ou atualiza o existente.
  // spotifyPlaylistUrl e youtubeMusicUrl só valem para a rádio. Se o
  // banco ainda não tiver as colunas (migration 001 não rodada), salva
  // sem elas e avisa.
  async function saveChannel(kind: 'tv' | 'radio', title: string, liveUrl: string, isLive: boolean, spotifyPlaylistUrl?: string, youtubeMusicUrl?: string) {
    setError('');
    setNotice('');
    const sb = getSupabase();
    const { data: existing } = await sb
      .from('media_channels')
      .select('id')
      .eq('church_id', churchId)
      .eq('kind', kind)
      .maybeSingle();
    const row: Record<string, unknown> = { title, live_url: liveUrl || null, is_live: isLive, updated_at: new Date().toISOString() };
    if (kind === 'radio' && spotifyPlaylistUrl !== undefined) {
      row.spotify_playlist_url = spotifyPlaylistUrl.trim() || null;
    }
    if (kind === 'radio' && youtubeMusicUrl !== undefined) {
      row.youtube_music_url = youtubeMusicUrl.trim() || null;
    }
    const upsert = async (r: Record<string, unknown>) => existing
      ? sb.from('media_channels').update(r).eq('id', existing.id)
      : sb.from('media_channels').insert({ ...r, church_id: churchId, kind });
    let { error: err } = await upsert(row);
    if (err && (err.message.includes('spotify_playlist_url') || err.message.includes('youtube_music_url'))) {
      delete row.spotify_playlist_url;
      delete row.youtube_music_url;
      ({ error: err } = await upsert(row));
      if (!err) {
        setNotice(
          (kind === 'tv' ? t('painel.tvSalva') : t('painel.radioSalva')) +
          t('painel.migracaoNota'),
        );
        loadAll(churchId);
        return;
      }
    }
    if (err) setError(err.message);
    else {
      setNotice(kind === 'tv' ? t('painel.tvSalva') : t('painel.radioSalva'));
      loadAll(churchId);
    }
  }

  async function deleteMedia(table: string, id: string) {
    setError('');
    setNotice('');
    const { error: err } = await getSupabase().from(table).delete().eq('id', id);
    if (err) setError(err.message);
    else {
      setNotice(t('painel.removido'));
      loadAll(churchId);
    }
  }

  // Aconselhamento pastoral: marca o pedido como respondido.
  async function markCounselingAnswered(id: string) {
    setError('');
    setNotice('');
    const { error: err } = await getSupabase()
      .from('counseling_requests')
      .update({ respondido: true })
      .eq('id', id);
    if (err) setError(err.message);
    else {
      setNotice(t('painel.aconsRespondido'));
      loadAll(churchId);
    }
  }

  function askAI() {
    // PENDENTE: o assistente pastoral com IA precisa de uma chave de provedor
    // (ex.: OpenAI) configurada no servidor — ver README. Por enquanto, mostra
    // uma orientação de uso sem chamar nenhuma IA.
    setAiAnswer(t('painel.iaResposta').replace('{tema}', aiQuestion));
  }

  if (!isSupabaseConfigured()) {
    return <p className="notice">{t('painel.semBanco')}</p>;
  }

  return (
    <>
      <h1>{t('painel.titulo')}</h1>
      {error && <p className="error">{error}</p>}
      {notice && <p className="notice">{notice}</p>}
      {churches.length > 0 && (
        <label>
          {t('painel.igreja')}
          <select value={churchId} onChange={(e) => setChurchId(e.target.value)}>
            {churches.map((c) => (
              <option key={c.id} value={c.id}>{c.name} — {PLANS[c.plan].name} ({c.plan_status})</option>
            ))}
          </select>
        </label>
      )}
      {church && (
        <div className="tabs">
          {TABS.map((tabItem) => (
            <button key={tabItem.id} className={tab === tabItem.id ? 'active' : ''} onClick={() => setTab(tabItem.id)}>{t(tabItem.key)}</button>
          ))}
        </div>
      )}

      {church && church.plan_status === 'pendente' && (
        <PagamentoAutomaticoAsaas slug={church.slug} nomeIgreja={church.name} plan={church.plan} />
      )}

      {tab === 'resumo' && church && (
        <div className="grid">
          <div className="card"><h3>{t('painel.membrosAtivos')}</h3><p className="price">{members.filter((m) => m.active).length}</p></div>
          <div className="card"><h3>{t('painel.visitantes')}</h3><p className="price">{visitors.length}</p></div>
          <div className="card"><h3>{t('painel.pedidosOracao')}</h3><p className="price">{prayers.length}</p></div>
          <div className="card"><h3>{t('painel.aconselhamento')}</h3><p className="price">{counseling.filter((c) => !c.respondido).length} {t('painel.pendentes')}</p></div>
          <div className="card"><h3>{t('painel.saldoMes')}</h3><p className="price">{formatBRL(totals.saldo)}</p></div>
        </div>
      )}

      {tab === 'resumo' && church && aniversariantesMes.length > 0 && (
        <div className="card">
          <h3>🎂 {t('painel.aniversariantesMes')}</h3>
          {aniversariantesMes.map(({ m, dia, hoje }) => { const link = parabensLink(m); return (
            <p key={m.id}>
              <strong>{String(dia).padStart(2, '0')}</strong> — {m.name}
              {hoje && <> 🎉 <strong>{t('painel.fazAnosHoje')}</strong></>}
              {link && <> — <a href={link} target="_blank" rel="noreferrer">🎂 {t('painel.parabensWhatsapp')}</a></>}
              <> — <a href="#" onClick={(e) => { e.preventDefault(); gerarCartao(m); }}>🎴 {t('painel.cartaoAniversario')}</a></>
            </p>
          ); })}
        </div>
      )}

      {tab === 'membros' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); insert('members', { name: memberName, phone: memberPhone.trim() || null, birth_date: memberBirth || null }); setMemberName(''); setMemberPhone(''); setMemberBirth(''); }}>
            <label>{t('painel.nomeMembro')}<input value={memberName} onChange={(e) => setMemberName(e.target.value)} required /></label>
            <label>{t('painel.telefone')}<input value={memberPhone} onChange={(e) => setMemberPhone(e.target.value)} placeholder={t('painel.telefonePh')} /></label>
            <label>{t('painel.dataNascimento')}<input type="date" value={memberBirth} onChange={(e) => setMemberBirth(e.target.value)} /></label>
            <button className="btn" type="submit">{t('painel.adicionarMembro')}</button>
          </form>
          <table><thead><tr><th>{t('painel.nome')}</th><th>{t('painel.email')}</th><th>{t('painel.telefoneCol')}</th><th>{t('painel.dataNascimento')}</th><th>{t('painel.ativo')}</th><th></th></tr></thead><tbody>
            {members.map((m) => { const link = parabensLink(m); return (<tr key={m.id}><td>{m.name}</td><td>{m.email || '—'}</td><td>{m.phone || '—'}</td><td>{m.birth_date ? `${m.birth_date.slice(8, 10)}/${m.birth_date.slice(5, 7)}` : '—'}</td><td>{m.active ? t('painel.sim') : t('painel.nao')}</td><td>{link && (<a href={link} target="_blank" rel="noreferrer">🎂 {t('painel.parabensWhatsapp')}</a>)} <a href="#" onClick={(e) => { e.preventDefault(); gerarCartao(m); }}>🎴 {t('painel.cartaoAniversario')}</a></td></tr>); })}
          </tbody></table>
        </>
      )}

      {tab === 'visitantes' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); insert('visitors', { name: visitorName }); setVisitorName(''); }}>
            <label>{t('painel.nomeVisitante')}<input value={visitorName} onChange={(e) => setVisitorName(e.target.value)} required /></label>
            <button className="btn" type="submit">{t('painel.registrarVisitante')}</button>
          </form>
          <table><thead><tr><th>{t('painel.nome')}</th><th>{t('painel.etapa')}</th></tr></thead><tbody>
            {visitors.map((v) => (<tr key={v.id}><td>{v.name}</td><td>{v.stage}</td></tr>))}
          </tbody></table>
        </>
      )}

      {tab === 'amigos' && (
        <>
          <p className="muted">{t('painel.amigosIntro')}</p>
          <form onSubmit={(e) => { e.preventDefault(); insert('church_friends', { name: friendName, phone: friendPhone.trim() || null, invited_by: friendInvitedBy.trim() || null, notes: friendNotes.trim() || null }); setFriendName(''); setFriendPhone(''); setFriendInvitedBy(''); setFriendNotes(''); }}>
            <label>{t('painel.amigoNome')}<input value={friendName} onChange={(e) => setFriendName(e.target.value)} required /></label>
            <label>{t('painel.telefone')}<input value={friendPhone} onChange={(e) => setFriendPhone(e.target.value)} placeholder={t('painel.telefonePh')} /></label>
            <label>{t('painel.amigoConvidou')}<input value={friendInvitedBy} onChange={(e) => setFriendInvitedBy(e.target.value)} /></label>
            <label>{t('painel.amigoObs')}<input value={friendNotes} onChange={(e) => setFriendNotes(e.target.value)} /></label>
            <button className="btn" type="submit">{t('painel.adicionarAmigo')}</button>
          </form>
          {friends.length === 0 ? (
            <p className="muted">{t('painel.amigosNenhum')}</p>
          ) : (
            <table><thead><tr><th>{t('painel.nome')}</th><th>{t('painel.telefoneCol')}</th><th>{t('painel.convidadoPor')}</th><th>{t('painel.amigoObs')}</th><th></th></tr></thead><tbody>
              {friends.map((f) => { const link = amigoLink(f); return (<tr key={f.id}><td>{f.name}</td><td>{f.phone || '—'}</td><td>{f.invited_by || '—'}</td><td>{f.notes || '—'}</td><td>{link && (<a href={link} target="_blank" rel="noreferrer">📲 {t('painel.conversarWhatsapp')}</a>)} <a href="#" onClick={(e) => { e.preventDefault(); deleteMedia('church_friends', f.id); }}>{t('painel.remover')}</a></td></tr>); })}
            </tbody></table>
          )}
        </>
      )}

      {tab === 'oracoes' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); insert('prayer_requests', { title: prayerTitle, content: prayerContent, is_public: false }); setPrayerTitle(''); setPrayerContent(''); }}>
            <label>{t('painel.tituloLabel')}<input value={prayerTitle} onChange={(e) => setPrayerTitle(e.target.value)} required /></label>
            <label>{t('painel.pedidoLabel')}<textarea value={prayerContent} onChange={(e) => setPrayerContent(e.target.value)} rows={3} required /></label>
            <button className="btn" type="submit">{t('painel.registrarPedido')}</button>
          </form>
          {prayers.map((p) => (<div className="card" key={p.id}><h3>{p.title}</h3><p>{p.content}</p><p className="muted">{p.is_public ? t('painel.publico') : t('painel.privado')} — {p.answered ? t('painel.respondido') : t('painel.emOracao')}</p></div>))}
        </>
      )}

      {tab === 'aconselhamento' && (
        <>
          <p className="muted">{t('painel.aconsIntro')}</p>
          {counseling.length === 0 ? (
            <p className="muted">{t('painel.aconsNenhum')}</p>
          ) : (
            counseling.map((c) => (
              <div className="card" key={c.id}>
                <h3>{c.assunto}</h3>
                <p>
                  <strong>{c.nome || t('painel.semNome')}</strong>
                  {c.contato ? ` — ${c.contato}` : ''}
                </p>
                <p>{c.mensagem}</p>
                <p className="muted">
                  {new Date(c.created_at).toLocaleString(locale)} —{' '}
                  {c.respondido ? t('painel.respondido') : t('painel.aguardando')}
                </p>
                {!c.respondido && (
                  <button className="btn" type="button" onClick={() => markCounselingAnswered(c.id)}>
                    {t('painel.marcarRespondido')}
                  </button>
                )}
              </div>
            ))
          )}
        </>
      )}

      {tab === 'eventos' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); insert('events', { title: eventTitle, starts_at: new Date(eventDate).toISOString() }); setEventTitle(''); setEventDate(''); }}>
            <label>{t('painel.tituloLabel')}<input value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} required /></label>
            <label>{t('painel.dataHora')}<input type="datetime-local" value={eventDate} onChange={(e) => setEventDate(e.target.value)} required /></label>
            <button className="btn" type="submit">{t('painel.criarEvento')}</button>
          </form>
          {events.map((ev) => (<div className="card" key={ev.id}><h3>{ev.title}</h3><p>{new Date(ev.starts_at).toLocaleString(locale)}</p></div>))}
        </>
      )}

      {tab === 'escala' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); const membro = members.find((mm) => mm.id === escalaMemberId); if (!membro) return; insert('escalas', { member_id: membro.id, member_name: membro.name, funcao: escalaFuncao.trim(), data: escalaData, horario: escalaHora || null, culto: escalaCulto.trim() || null }); setEscalaFuncao(''); setEscalaCulto(''); }}>
            <label>{t('painel.membroLabel')}<select value={escalaMemberId} onChange={(e) => setEscalaMemberId(e.target.value)} required>
              <option value="">—</option>
              {members.map((mm) => (<option key={mm.id} value={mm.id}>{mm.name}</option>))}
            </select></label>
            <label>{t('painel.funcaoLabel')}<input value={escalaFuncao} onChange={(e) => setEscalaFuncao(e.target.value)} required list="funcoes-escala" placeholder="Louvor" />
              <datalist id="funcoes-escala"><option value="Louvor" /><option value="Diaconia" /><option value="Recepção" /><option value="Pregação" /><option value="Intercessão" /><option value="Mídia / Som" /><option value="Escola Bíblica" /><option value="Limpeza" /></datalist></label>
            <label>{t('painel.dataLabel')}<input type="date" value={escalaData} onChange={(e) => setEscalaData(e.target.value)} required /></label>
            <label>{t('painel.horarioLabel')}<input type="time" value={escalaHora} onChange={(e) => setEscalaHora(e.target.value)} /></label>
            <label>{t('painel.cultoLabel')}<input value={escalaCulto} onChange={(e) => setEscalaCulto(e.target.value)} placeholder="Culto de Domingo" /></label>
            <button className="btn" type="submit">{t('painel.adicionarEscala')}</button>
          </form>
          {escalas.map((e) => { const link = escalaLink(e); return (
            <div className="card" key={e.id}>
              <h3>{e.data.slice(8, 10)}/{e.data.slice(5, 7)}/{e.data.slice(0, 4)}{e.horario ? ` · ${e.horario}` : ''}{e.culto ? ` — ${e.culto}` : ''}</h3>
              <p>{e.member_name} — {e.funcao}</p>
              <p>
                {link && (<a href={link} target="_blank" rel="noreferrer">📲 {t('painel.avisarWhatsapp')}</a>)}
                {' '}<a href="#" onClick={(ev) => { ev.preventDefault(); deleteMedia('escalas', e.id); }}>{t('painel.remover')}</a>
              </p>
            </div>
          ); })}
        </>
      )}

      {tab === 'agenda' && (
        <>
          <div>
            <button className="btn" type="button" onClick={() => setAgendaModo('mes')}>{t('painel.mesBtn')}</button>{' '}
            <button className="btn" type="button" onClick={() => setAgendaModo('ano')}>{t('painel.anoBtn')}</button>{' '}
            <button className="btn" type="button" onClick={() => setAgendaRef(new Date(agendaRef.getFullYear() - (agendaModo === 'ano' ? 1 : 0), agendaRef.getMonth() - (agendaModo === 'mes' ? 1 : 0), 1))}>‹</button>{' '}
            <strong>{agendaModo === 'mes' ? agendaRef.toLocaleDateString(locale, { month: 'long', year: 'numeric' }) : agendaRef.getFullYear()}</strong>{' '}
            <button className="btn" type="button" onClick={() => setAgendaRef(new Date(agendaRef.getFullYear() + (agendaModo === 'ano' ? 1 : 0), agendaRef.getMonth() + (agendaModo === 'mes' ? 1 : 0), 1))}>›</button>
          </div>
          {agendaModo === 'mes' && (
            <div className="card">
              {agendaItens.filter((i) => i.quando.getFullYear() === agendaRef.getFullYear() && i.quando.getMonth() === agendaRef.getMonth()).length === 0 && (<p>{t('painel.semItens')}</p>)}
              {agendaItens.filter((i) => i.quando.getFullYear() === agendaRef.getFullYear() && i.quando.getMonth() === agendaRef.getMonth()).map((i, idx) => (
                <p key={idx}><strong>{String(i.quando.getDate()).padStart(2, '0')}</strong> — {i.titulo} <span className="muted">{i.detalhe}</span></p>
              ))}
            </div>
          )}
          {agendaModo === 'ano' && (
            <>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((mes) => {
                const doMes = agendaItens.filter((i) => i.quando.getFullYear() === agendaRef.getFullYear() && i.quando.getMonth() === mes);
                return (
                  <div className="card" key={mes}>
                    <h3>{new Date(agendaRef.getFullYear(), mes, 1).toLocaleDateString(locale, { month: 'long' })}</h3>
                    {doMes.length === 0 && (<p className="muted">{t('painel.semItens')}</p>)}
                    {doMes.map((i, idx) => (
                      <p key={idx}><strong>{String(i.quando.getDate()).padStart(2, '0')}</strong> — {i.titulo} <span className="muted">{i.detalhe}</span></p>
                    ))}
                  </div>
                );
              })}
            </>
          )}
        </>
      )}

      {tab === 'sermoes' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); insert('sermons', { title: sermonTitle }); setSermonTitle(''); }}>
            <label>{t('painel.tituloSermao')}<input value={sermonTitle} onChange={(e) => setSermonTitle(e.target.value)} required /></label>
            <button className="btn" type="submit">{t('painel.salvarSermao')}</button>
          </form>
          {sermons.map((s) => (<div className="card" key={s.id}><h3>{s.title}</h3><p>{s.preacher || ''} {s.bible_reference || ''}</p></div>))}
        </>
      )}

      {tab === 'financas' && (
        <>
          <div className="grid">
            <div className="card"><h3>{t('painel.dizimos')}</h3><p className="price">{formatBRL(totals.dizimos)}</p></div>
            <div className="card"><h3>{t('painel.ofertas')}</h3><p className="price">{formatBRL(totals.ofertas)}</p></div>
            <div className="card"><h3>{t('painel.despesas')}</h3><p className="price">{formatBRL(totals.despesas)}</p></div>
            <div className="card"><h3>{t('painel.saldo')}</h3><p className="price">{formatBRL(totals.saldo)}</p></div>
          </div>
          <h3>{t('painel.porMes')}</h3>
          {monthly.length === 0 ? <p className="muted">{t('painel.semLancamentos')}</p> : monthly.map(([month, value]) => (
            <p key={month}>{month}: {formatBRL(value)}</p>
          ))}
          <form onSubmit={(e) => { e.preventDefault(); insert('finance_entries', { kind: financeKind, amount: Number(financeAmount), description: financeDesc }); setFinanceAmount(''); setFinanceDesc(''); }}>
            <label>
              {t('painel.tipo')}
              <select value={financeKind} onChange={(e) => setFinanceKind(e.target.value as typeof financeKind)}>
                <option value="dizimo">{t('painel.dizimo')}</option>
                <option value="oferta">{t('painel.oferta')}</option>
                <option value="despesa">{t('painel.despesa')}</option>
              </select>
            </label>
            <label>{t('painel.valor')}<input type="number" step="0.01" min="0.01" value={financeAmount} onChange={(e) => setFinanceAmount(e.target.value)} required /></label>
            <label>{t('painel.descricao')}<input value={financeDesc} onChange={(e) => setFinanceDesc(e.target.value)} /></label>
            <button className="btn" type="submit">{t('painel.lancar')}</button>
          </form>
        </>
      )}

      {tab === 'mural' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); insert('announcements', { title: annTitle, content: annContent }); setAnnTitle(''); setAnnContent(''); }}>
            <label>{t('painel.tituloLabel')}<input value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} required /></label>
            <label>{t('painel.avisoLabel')}<textarea value={annContent} onChange={(e) => setAnnContent(e.target.value)} rows={3} required /></label>
            <button className="btn" type="submit">{t('painel.publicarAviso')}</button>
          </form>
          {announcements.map((a) => (<div className="card" key={a.id}><h3>{a.title}</h3><p>{a.content}</p></div>))}
        </>
      )}

      {tab === 'noticias' && (
        <>
          <p className="muted">{t('painel.noticiasNota')}</p>
          <form onSubmit={(e) => { e.preventDefault(); insert('news', { title: newsTitle, summary: newsSummary.trim() || null, content: newsContent.trim() || null, source_url: newsSourceUrl.trim() || null }); setNewsTitle(''); setNewsSummary(''); setNewsContent(''); setNewsSourceUrl(''); }}>
            <label>{t('painel.tituloLabel')}<input value={newsTitle} onChange={(e) => setNewsTitle(e.target.value)} required /></label>
            <label>{t('painel.resumoLabel')}<input value={newsSummary} onChange={(e) => setNewsSummary(e.target.value)} placeholder={t('painel.resumoPh')} /></label>
            <label>{t('painel.textoLabel')}<textarea value={newsContent} onChange={(e) => setNewsContent(e.target.value)} rows={6} /></label>
            <label>{t('painel.fonteLabel')}<input value={newsSourceUrl} onChange={(e) => setNewsSourceUrl(e.target.value)} placeholder={t('painel.fontePh')} /></label>
            <button className="btn" type="submit">{t('painel.publicarNoticia')}</button>
          </form>
          {news.length === 0 ? (
            <p className="muted">{t('painel.nenhumaNoticia')}</p>
          ) : (
            news.map((n) => (
              <div className="card" key={n.id}>
                <h3>{n.title}</h3>
                <p className="muted">{new Date(n.published_at).toLocaleDateString(locale)}</p>
                {n.summary && <p>{n.summary}</p>}
                <button className="btn secondary" type="button" onClick={() => deleteMedia('news', n.id)}>{t('painel.excluir')}</button>
              </div>
            ))
          )}
        </>
      )}

      {tab === 'enviar' && church && (
        <>
          <p className="muted">{t('painel.enviarNota')}</p>

          <h3>{t('painel.versiculoDia')}</h3>
          <div className="card">
            <h3>{versiculoHoje.palavra} — {versiculoHoje.referencia}</h3>
            <p>&ldquo;{versiculoHoje.texto}&rdquo;</p>
            <p>
              <a className="btn" href={linkWhatsApp(mensagemVersiculo)} target="_blank" rel="noreferrer">
                {t('painel.enviarWhats')}
              </a>{' '}
              <button className="btn secondary" type="button" onClick={() => copiarMensagem(mensagemVersiculo, 'versiculo')}>
                {t('painel.copiarMensagem')}
              </button>
            </p>
            {copiado === 'versiculo' && <p className="notice">{t('painel.mensagemCopiada')}</p>}
          </div>

          <h3>{t('painel.avisosMural')}</h3>
          {announcements.length === 0 ? (
            <p className="muted">{t('painel.nenhumAviso')}</p>
          ) : (
            announcements.map((a) => {
              const msg = mensagemAviso(church.name, a.title, a.content);
              return (
                <div className="card" key={a.id}>
                  <h3>{a.title}</h3>
                  <p>{a.content}</p>
                  <p>
                    <a className="btn" href={linkWhatsApp(msg)} target="_blank" rel="noreferrer">
                      {t('painel.enviarWhats')}
                    </a>{' '}
                    <button className="btn secondary" type="button" onClick={() => copiarMensagem(msg, `aviso-${a.id}`)}>
                      {t('painel.copiar')}
                    </button>
                  </p>
                  {copiado === `aviso-${a.id}` && <p className="notice">{t('painel.mensagemCopiada')}</p>}
                </div>
              );
            })
          )}

          <h3>{t('painel.membrosTitulo')}</h3>
          {members.filter((m) => m.active).length === 0 ? (
            <p className="muted">{t('painel.nenhumMembro')}</p>
          ) : (
            <table>
              <thead><tr><th>{t('painel.nome')}</th><th>{t('painel.telefoneCol')}</th><th>{t('painel.versiculoDia')}</th></tr></thead>
              <tbody>
                {members.filter((m) => m.active).map((m) => {
                  const wa = normalizarTelefoneWaMe(m.phone);
                  return (
                    <tr key={m.id}>
                      <td>{m.name}</td>
                      <td>{m.phone || '—'}</td>
                      <td>
                        {wa ? (
                          <a href={linkWhatsApp(mensagemVersiculo, wa)} target="_blank" rel="noreferrer">
                            {t('painel.enviarVersiculo')}
                          </a>
                        ) : (
                          <span className="muted">{t('painel.semTelefone')}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </>
      )}

      {tab === 'chat' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); insert('messages', { scope: 'interno', author_name: chatName, content: chatContent }); setChatContent(''); }}>
            <label>{t('painel.seuNome')}<input value={chatName} onChange={(e) => setChatName(e.target.value)} required /></label>
            <label>{t('painel.mensagem')}<textarea value={chatContent} onChange={(e) => setChatContent(e.target.value)} rows={3} required /></label>
            <button className="btn" type="submit">{t('painel.enviarChat')}</button>
          </form>
          {chatMessages.map((m) => (<div className="card" key={m.id}><strong>{m.author_name}</strong><p>{m.content}</p></div>))}
        </>
      )}

      {tab === 'ia' && (
        <>
          <p>{t('painel.iaIntro')}</p>
          <p className="muted">{t('painel.iaPendente')}</p>
          <label>{t('painel.iaPergunta')}<input value={aiQuestion} onChange={(e) => setAiQuestion(e.target.value)} placeholder={t('painel.iaPerguntaPh')} /></label>
          <button className="btn" onClick={askAI}>{t('painel.iaPedir')}</button>
          {aiAnswer && <pre style={{ whiteSpace: 'pre-wrap' }}>{aiAnswer}</pre>}
        </>
      )}

      {tab === 'midia' && (
        <>
          <p>
            {t('painel.midiaIntroA')}
            <a href="/tv">TV</a>, <a href="/radio">{t('menu.radio')}</a> e <a href="/podcast">Podcast</a>
            {t('painel.midiaIntroB')}<code>?igreja={church?.slug}</code>{t('painel.midiaIntroC')}
          </p>

          <h3>{t('painel.tvTitulo')}</h3>
          <form onSubmit={(e) => { e.preventDefault(); saveChannel('tv', tvTitle, tvLiveUrl, tvIsLive); }}>
            <label>{t('painel.tituloTransmissao')}<input value={tvTitle} onChange={(e) => setTvTitle(e.target.value)} placeholder={t('painel.tituloTransmissaoPh')} /></label>
            <label>
              {t('painel.linkYoutube')}
              <input
                value={tvLiveUrl}
                onChange={(e) => setTvLiveUrl(e.target.value)}
                placeholder="Ex.: https://www.youtube.com/watch?v=... ou https://www.youtube.com/embed/live_stream?channel=..."
              />
            </label>
            <label>
              <input
                type="checkbox"
                checked={tvIsLive}
                onChange={(e) => setTvIsLive(e.target.checked)}
                style={{ width: 'auto' }}
              />{' '}
              {t('painel.aoVivoAgora')}
            </label>
            <button className="btn" type="submit">{t('painel.salvarTv')}</button>
          </form>

          <h3>{t('painel.radioTitulo')}</h3>
          <form onSubmit={(e) => { e.preventDefault(); saveChannel('radio', radioTitle, radioStreamUrl, radioIsLive, radioSpotifyUrl, radioYoutubeMusicUrl); }}>
            <label>{t('painel.tituloRadio')}<input value={radioTitle} onChange={(e) => setRadioTitle(e.target.value)} placeholder={t('painel.tituloRadioPh')} /></label>
            <label>
              {t('painel.streamLabel')}
              <input
                value={radioStreamUrl}
                onChange={(e) => setRadioStreamUrl(e.target.value)}
                placeholder={t('painel.streamPh')}
              />
            </label>
            <label>
              {t('painel.videoLouvorLabel')}
              <input
                value={radioYoutubeMusicUrl}
                onChange={(e) => setRadioYoutubeMusicUrl(e.target.value)}
                placeholder="Ex.: https://www.youtube.com/watch?v=FFf1KgRoGbI"
              />
            </label>
            <p className="muted">{t('painel.videoLouvorNota')}</p>
            <label>
              {t('painel.spotifyLabel')}
              <input
                value={radioSpotifyUrl}
                onChange={(e) => setRadioSpotifyUrl(e.target.value)}
                placeholder="Ex.: https://open.spotify.com/playlist/061jx8DxM6A8V0qEQFxGT3"
              />
            </label>
            <p className="muted">{t('painel.spotifyNota')}</p>
            <label>
              <input
                type="checkbox"
                checked={radioIsLive}
                onChange={(e) => setRadioIsLive(e.target.checked)}
                style={{ width: 'auto' }}
              />{' '}
              {t('painel.noArAgora')}
            </label>
            <button className="btn" type="submit">{t('painel.salvarRadio')}</button>
          </form>

          <h3>{t('painel.gravadoTitulo')}</h3>
          <form onSubmit={(e) => { e.preventDefault(); insert('media_items', { kind: itemKind, title: itemTitle, description: itemDesc, media_url: itemUrl }); setItemTitle(''); setItemDesc(''); setItemUrl(''); }}>
            <label>
              {t('painel.tipo')}
              <select value={itemKind} onChange={(e) => setItemKind(e.target.value as typeof itemKind)}>
                <option value="video">{t('painel.videoTv')}</option>
                <option value="audio">{t('painel.audioRadio')}</option>
              </select>
            </label>
            <label>{t('painel.tituloLabel')}<input value={itemTitle} onChange={(e) => setItemTitle(e.target.value)} required /></label>
            <label>{t('painel.descricao')}<input value={itemDesc} onChange={(e) => setItemDesc(e.target.value)} /></label>
            <label>{t('painel.linkItem')}<input value={itemUrl} onChange={(e) => setItemUrl(e.target.value)} required /></label>
            <button className="btn" type="submit">{t('painel.cadastrar')}</button>
          </form>
          {mediaItems.map((item) => (
            <div className="card" key={item.id}>
              <h3>{item.title}</h3>
              <p className="muted">{item.kind === 'video' ? t('painel.video') : t('painel.audio')} — {item.media_url}</p>
              <button className="btn secondary" type="button" onClick={() => deleteMedia('media_items', item.id)}>{t('painel.remover')}</button>
            </div>
          ))}

          <h3>{t('painel.podcastTitulo')}</h3>
          <form onSubmit={(e) => { e.preventDefault(); insert('podcast_episodes', { title: epTitle, description: epDesc, media_url: epUrl, media_kind: epKind }); setEpTitle(''); setEpDesc(''); setEpUrl(''); }}>
            <label>
              {t('painel.tipo')}
              <select value={epKind} onChange={(e) => setEpKind(e.target.value as typeof epKind)}>
                <option value="audio">{t('painel.audio')}</option>
                <option value="video">{t('painel.video')}</option>
              </select>
            </label>
            <label>{t('painel.tituloEpisodio')}<input value={epTitle} onChange={(e) => setEpTitle(e.target.value)} required /></label>
            <label>{t('painel.descricao')}<input value={epDesc} onChange={(e) => setEpDesc(e.target.value)} /></label>
            <label>{t('painel.linkEpisodio')}<input value={epUrl} onChange={(e) => setEpUrl(e.target.value)} required /></label>
            <button className="btn" type="submit">{t('painel.cadastrarEpisodio')}</button>
          </form>
          {podcastEps.map((ep) => (
            <div className="card" key={ep.id}>
              <h3>{ep.title}</h3>
              <p className="muted">{ep.media_kind === 'video' ? t('painel.video') : t('painel.audio')} — {ep.media_url}</p>
              <button className="btn secondary" type="button" onClick={() => deleteMedia('podcast_episodes', ep.id)}>{t('painel.remover')}</button>
            </div>
          ))}
        </>
      )}
    </>
  );
}
