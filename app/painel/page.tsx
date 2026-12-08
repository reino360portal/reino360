'use client';

import { useEffect, useMemo, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { getVersiculoDoDia } from '../../lib/versiculo-do-dia';
import { linkWhatsApp, mensagemAviso, mensagemVersiculoDoDia, normalizarTelefoneWaMe } from '../../lib/enviar';
import { formatBRL, PLANS, type Church, type CounselingRequest, type FinanceEntry, type MediaChannel, type MediaItem, type Member, type NewsItem, type PodcastEpisode, type PrayerRequest, type Sermon, type Visitor, type ChurchEvent } from '../../lib/types';
import PagamentoAutomaticoAsaas from '../../components/PagamentoAutomaticoAsaas';

type Tab = 'resumo' | 'membros' | 'visitantes' | 'oracoes' | 'aconselhamento' | 'eventos' | 'sermoes' | 'financas' | 'mural' | 'noticias' | 'enviar' | 'chat' | 'ia' | 'midia';

const TABS: { id: Tab; label: string }[] = [
  { id: 'resumo', label: 'Visão geral' },
  { id: 'membros', label: 'Membros' },
  { id: 'visitantes', label: 'Visitantes' },
  { id: 'oracoes', label: 'Orações' },
  { id: 'aconselhamento', label: 'Aconselhamento' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'sermoes', label: 'Sermões' },
  { id: 'financas', label: 'Finanças' },
  { id: 'mural', label: 'Mural' },
  { id: 'noticias', label: 'Notícias' },
  { id: 'enviar', label: 'Enviar aos membros' },
  { id: 'chat', label: 'Chat interno' },
  { id: 'ia', label: 'IA pastoral' },
  { id: 'midia', label: 'TV, Rádio e Podcast' },
];

export default function PainelPage() {
  const [churches, setChurches] = useState<Church[]>([]);
  const [churchId, setChurchId] = useState('');
  const [tab, setTab] = useState<Tab>('resumo');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [members, setMembers] = useState<Member[]>([]);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [prayers, setPrayers] = useState<PrayerRequest[]>([]);
  const [counseling, setCounseling] = useState<CounselingRequest[]>([]);
  const [events, setEvents] = useState<ChurchEvent[]>([]);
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
  const [copiado, setCopiado] = useState('');
  const [visitorName, setVisitorName] = useState('');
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
      setError('Não foi possível copiar. Copie a mensagem manualmente.');
    }
  }

  async function loadAll(id: string) {
    const sb = getSupabase();
    const [m, v, p, co, e, s, f, a, nw, cm, ch, mi, pe] = await Promise.all([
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
    ]);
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
        setError('Entre primeiro com a conta da igreja (página Entrar).');
        return;
      }
      const { data } = await sb.from('churches').select('*').eq('owner_id', userData.user.id).order('name');
      if (data && data.length > 0) {
        setChurches(data as Church[]);
        setChurchId(data[0].id);
        loadAll(data[0].id);
      } else {
        setError('Nenhuma igreja encontrada para esta conta. Crie a página da igreja primeiro.');
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (churchId) loadAll(churchId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [churchId]);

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
      setNotice('Salvo com sucesso.');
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
          (kind === 'tv' ? 'TV ao vivo salva.' : 'Rádio ao vivo salva.') +
          ' A playlist do Spotify e o vídeo de louvor do YouTube só vão valer depois de rodar a migration 001_tv_radio_podcast.sql no SQL Editor do Supabase.',
        );
        loadAll(churchId);
        return;
      }
    }
    if (err) setError(err.message);
    else {
      setNotice(kind === 'tv' ? 'TV ao vivo salva.' : 'Rádio ao vivo salva.');
      loadAll(churchId);
    }
  }

  async function deleteMedia(table: string, id: string) {
    setError('');
    setNotice('');
    const { error: err } = await getSupabase().from(table).delete().eq('id', id);
    if (err) setError(err.message);
    else {
      setNotice('Removido.');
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
      setNotice('Pedido marcado como respondido.');
      loadAll(churchId);
    }
  }

  function askAI() {
    // PENDENTE: o assistente pastoral com IA precisa de uma chave de provedor
    // (ex.: OpenAI) configurada no servidor — ver README. Por enquanto, mostra
    // uma orientação de uso sem chamar nenhuma IA.
    setAiAnswer(
      `Tema: ${aiQuestion}\n\nPara preparar este sermão, comece definindo o texto-base, o objetivo da mensagem e uma aplicação prática para a igreja. Quando a IA pastoral estiver ligada (chave do provedor no servidor), ela vai sugerir textos, esboço e devocional aqui.`,
    );
  }

  if (!isSupabaseConfigured()) {
    return <p className="notice">Painel ainda sem banco configurado. Veja o README para conectar o Supabase.</p>;
  }

  return (
    <>
      <h1>Painel da igreja</h1>
      {error && <p className="error">{error}</p>}
      {notice && <p className="notice">{notice}</p>}
      {churches.length > 0 && (
        <label>
          Igreja
          <select value={churchId} onChange={(e) => setChurchId(e.target.value)}>
            {churches.map((c) => (
              <option key={c.id} value={c.id}>{c.name} — {PLANS[c.plan].name} ({c.plan_status})</option>
            ))}
          </select>
        </label>
      )}
      {church && (
        <div className="tabs">
          {TABS.map((t) => (
            <button key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>{t.label}</button>
          ))}
        </div>
      )}

      {church && church.plan_status === 'pendente' && (
        <PagamentoAutomaticoAsaas slug={church.slug} nomeIgreja={church.name} plan={church.plan} />
      )}

      {tab === 'resumo' && church && (
        <div className="grid">
          <div className="card"><h3>Membros ativos</h3><p className="price">{members.filter((m) => m.active).length}</p></div>
          <div className="card"><h3>Visitantes</h3><p className="price">{visitors.length}</p></div>
          <div className="card"><h3>Pedidos de oração</h3><p className="price">{prayers.length}</p></div>
          <div className="card"><h3>Aconselhamento</h3><p className="price">{counseling.filter((c) => !c.respondido).length} pendente(s)</p></div>
          <div className="card"><h3>Saldo do mês</h3><p className="price">{formatBRL(totals.saldo)}</p></div>
        </div>
      )}

      {tab === 'membros' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); insert('members', { name: memberName, phone: memberPhone.trim() || null }); setMemberName(''); setMemberPhone(''); }}>
            <label>Nome do membro<input value={memberName} onChange={(e) => setMemberName(e.target.value)} required /></label>
            <label>Telefone (WhatsApp)<input value={memberPhone} onChange={(e) => setMemberPhone(e.target.value)} placeholder="Ex.: (55) 99999-9999" /></label>
            <button className="btn" type="submit">Adicionar membro</button>
          </form>
          <table><thead><tr><th>Nome</th><th>E-mail</th><th>Telefone</th><th>Ativo</th></tr></thead><tbody>
            {members.map((m) => (<tr key={m.id}><td>{m.name}</td><td>{m.email || '—'}</td><td>{m.phone || '—'}</td><td>{m.active ? 'Sim' : 'Não'}</td></tr>))}
          </tbody></table>
        </>
      )}

      {tab === 'visitantes' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); insert('visitors', { name: visitorName }); setVisitorName(''); }}>
            <label>Nome do visitante<input value={visitorName} onChange={(e) => setVisitorName(e.target.value)} required /></label>
            <button className="btn" type="submit">Registrar visitante</button>
          </form>
          <table><thead><tr><th>Nome</th><th>Etapa</th></tr></thead><tbody>
            {visitors.map((v) => (<tr key={v.id}><td>{v.name}</td><td>{v.stage}</td></tr>))}
          </tbody></table>
        </>
      )}

      {tab === 'oracoes' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); insert('prayer_requests', { title: prayerTitle, content: prayerContent, is_public: false }); setPrayerTitle(''); setPrayerContent(''); }}>
            <label>Título<input value={prayerTitle} onChange={(e) => setPrayerTitle(e.target.value)} required /></label>
            <label>Pedido<textarea value={prayerContent} onChange={(e) => setPrayerContent(e.target.value)} rows={3} required /></label>
            <button className="btn" type="submit">Registrar pedido</button>
          </form>
          {prayers.map((p) => (<div className="card" key={p.id}><h3>{p.title}</h3><p>{p.content}</p><p className="muted">{p.is_public ? 'Público' : 'Privado'} — {p.answered ? 'Respondido' : 'Em oração'}</p></div>))}
        </>
      )}

      {tab === 'aconselhamento' && (
        <>
          <p className="muted">
            Pedidos de aconselhamento enviados pelo portal — confidenciais, só
            a sua igreja vê. Entre em contato com a pessoa e marque como
            respondido depois do atendimento.
          </p>
          {counseling.length === 0 ? (
            <p className="muted">Nenhum pedido de aconselhamento ainda.</p>
          ) : (
            counseling.map((c) => (
              <div className="card" key={c.id}>
                <h3>{c.assunto}</h3>
                <p>
                  <strong>{c.nome || 'Sem nome'}</strong>
                  {c.contato ? ` — ${c.contato}` : ''}
                </p>
                <p>{c.mensagem}</p>
                <p className="muted">
                  {new Date(c.created_at).toLocaleString('pt-BR')} —{' '}
                  {c.respondido ? 'Respondido' : 'Aguardando resposta'}
                </p>
                {!c.respondido && (
                  <button className="btn" type="button" onClick={() => markCounselingAnswered(c.id)}>
                    Marcar como respondido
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
            <label>Título<input value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} required /></label>
            <label>Data e hora<input type="datetime-local" value={eventDate} onChange={(e) => setEventDate(e.target.value)} required /></label>
            <button className="btn" type="submit">Criar evento</button>
          </form>
          {events.map((ev) => (<div className="card" key={ev.id}><h3>{ev.title}</h3><p>{new Date(ev.starts_at).toLocaleString('pt-BR')}</p></div>))}
        </>
      )}

      {tab === 'sermoes' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); insert('sermons', { title: sermonTitle }); setSermonTitle(''); }}>
            <label>Título do sermão<input value={sermonTitle} onChange={(e) => setSermonTitle(e.target.value)} required /></label>
            <button className="btn" type="submit">Salvar sermão</button>
          </form>
          {sermons.map((s) => (<div className="card" key={s.id}><h3>{s.title}</h3><p>{s.preacher || ''} {s.bible_reference || ''}</p></div>))}
        </>
      )}

      {tab === 'financas' && (
        <>
          <div className="grid">
            <div className="card"><h3>Dízimos</h3><p className="price">{formatBRL(totals.dizimos)}</p></div>
            <div className="card"><h3>Ofertas</h3><p className="price">{formatBRL(totals.ofertas)}</p></div>
            <div className="card"><h3>Despesas</h3><p className="price">{formatBRL(totals.despesas)}</p></div>
            <div className="card"><h3>Saldo</h3><p className="price">{formatBRL(totals.saldo)}</p></div>
          </div>
          <h3>Por mês</h3>
          {monthly.length === 0 ? <p className="muted">Sem lançamentos ainda.</p> : monthly.map(([month, value]) => (
            <p key={month}>{month}: {formatBRL(value)}</p>
          ))}
          <form onSubmit={(e) => { e.preventDefault(); insert('finance_entries', { kind: financeKind, amount: Number(financeAmount), description: financeDesc }); setFinanceAmount(''); setFinanceDesc(''); }}>
            <label>
              Tipo
              <select value={financeKind} onChange={(e) => setFinanceKind(e.target.value as typeof financeKind)}>
                <option value="dizimo">Dízimo</option>
                <option value="oferta">Oferta</option>
                <option value="despesa">Despesa</option>
              </select>
            </label>
            <label>Valor (R$)<input type="number" step="0.01" min="0.01" value={financeAmount} onChange={(e) => setFinanceAmount(e.target.value)} required /></label>
            <label>Descrição<input value={financeDesc} onChange={(e) => setFinanceDesc(e.target.value)} /></label>
            <button className="btn" type="submit">Lançar</button>
          </form>
        </>
      )}

      {tab === 'mural' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); insert('announcements', { title: annTitle, content: annContent }); setAnnTitle(''); setAnnContent(''); }}>
            <label>Título<input value={annTitle} onChange={(e) => setAnnTitle(e.target.value)} required /></label>
            <label>Aviso<textarea value={annContent} onChange={(e) => setAnnContent(e.target.value)} rows={3} required /></label>
            <button className="btn" type="submit">Publicar aviso</button>
          </form>
          {announcements.map((a) => (<div className="card" key={a.id}><h3>{a.title}</h3><p>{a.content}</p></div>))}
        </>
      )}

      {tab === 'noticias' && (
        <>
          <p className="muted">
            As notícias publicadas aqui aparecem na página pública de Notícias
            do portal, com o nome da sua igreja.
          </p>
          <form onSubmit={(e) => { e.preventDefault(); insert('news', { title: newsTitle, summary: newsSummary.trim() || null, content: newsContent.trim() || null, source_url: newsSourceUrl.trim() || null }); setNewsTitle(''); setNewsSummary(''); setNewsContent(''); setNewsSourceUrl(''); }}>
            <label>Título<input value={newsTitle} onChange={(e) => setNewsTitle(e.target.value)} required /></label>
            <label>Resumo<input value={newsSummary} onChange={(e) => setNewsSummary(e.target.value)} placeholder="Uma frase curta que aparece na lista de notícias" /></label>
            <label>Texto da notícia<textarea value={newsContent} onChange={(e) => setNewsContent(e.target.value)} rows={6} /></label>
            <label>Link da fonte (opcional)<input value={newsSourceUrl} onChange={(e) => setNewsSourceUrl(e.target.value)} placeholder="Ex.: https://www.exemplo.com/noticia" /></label>
            <button className="btn" type="submit">Publicar notícia</button>
          </form>
          {news.length === 0 ? (
            <p className="muted">Nenhuma notícia publicada ainda.</p>
          ) : (
            news.map((n) => (
              <div className="card" key={n.id}>
                <h3>{n.title}</h3>
                <p className="muted">{new Date(n.published_at).toLocaleDateString('pt-BR')}</p>
                {n.summary && <p>{n.summary}</p>}
                <button className="btn secondary" type="button" onClick={() => deleteMedia('news', n.id)}>Excluir</button>
              </div>
            ))
          )}
        </>
      )}

      {tab === 'enviar' && church && (
        <>
          <p className="muted">
            O WhatsApp abre com a mensagem pronta — é só escolher o grupo ou
            o contato e enviar. Não é um disparo automático: cada envio é
            feito com um toque pela igreja.
          </p>

          <h3>Versículo do dia</h3>
          <div className="card">
            <h3>{versiculoHoje.palavra} — {versiculoHoje.referencia}</h3>
            <p>&ldquo;{versiculoHoje.texto}&rdquo;</p>
            <p>
              <a className="btn" href={linkWhatsApp(mensagemVersiculo)} target="_blank" rel="noreferrer">
                Enviar no WhatsApp
              </a>{' '}
              <button className="btn secondary" type="button" onClick={() => copiarMensagem(mensagemVersiculo, 'versiculo')}>
                Copiar mensagem
              </button>
            </p>
            {copiado === 'versiculo' && <p className="notice">Mensagem copiada.</p>}
          </div>

          <h3>Avisos do mural</h3>
          {announcements.length === 0 ? (
            <p className="muted">Nenhum aviso publicado ainda. Publique um aviso na aba Mural.</p>
          ) : (
            announcements.map((a) => {
              const msg = mensagemAviso(church.name, a.title, a.content);
              return (
                <div className="card" key={a.id}>
                  <h3>{a.title}</h3>
                  <p>{a.content}</p>
                  <p>
                    <a className="btn" href={linkWhatsApp(msg)} target="_blank" rel="noreferrer">
                      Enviar no WhatsApp
                    </a>{' '}
                    <button className="btn secondary" type="button" onClick={() => copiarMensagem(msg, `aviso-${a.id}`)}>
                      Copiar
                    </button>
                  </p>
                  {copiado === `aviso-${a.id}` && <p className="notice">Mensagem copiada.</p>}
                </div>
              );
            })
          )}

          <h3>Membros</h3>
          {members.filter((m) => m.active).length === 0 ? (
            <p className="muted">Nenhum membro ativo ainda. Cadastre os membros na aba Membros, com o telefone.</p>
          ) : (
            <table>
              <thead><tr><th>Nome</th><th>Telefone</th><th>Versículo do dia</th></tr></thead>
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
                            Enviar versículo no WhatsApp
                          </a>
                        ) : (
                          <span className="muted">Sem telefone válido</span>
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
            <label>Seu nome<input value={chatName} onChange={(e) => setChatName(e.target.value)} required /></label>
            <label>Mensagem<textarea value={chatContent} onChange={(e) => setChatContent(e.target.value)} rows={3} required /></label>
            <button className="btn" type="submit">Enviar (só a igreja vê)</button>
          </form>
          {chatMessages.map((m) => (<div className="card" key={m.id}><strong>{m.author_name}</strong><p>{m.content}</p></div>))}
        </>
      )}

      {tab === 'ia' && (
        <>
          <p>Assistente pastoral com IA — ajuda a preparar sermões, devocionais e estudos.</p>
          <p className="muted">PENDENTE: ligar a IA com a chave do provedor no servidor (ver README). Por enquanto, a resposta é só uma orientação.</p>
          <label>Pergunta / tema<input value={aiQuestion} onChange={(e) => setAiQuestion(e.target.value)} placeholder="Ex.: sermão sobre fé em tempos difíceis" /></label>
          <button className="btn" onClick={askAI}>Pedir ajuda</button>
          {aiAnswer && <pre style={{ whiteSpace: 'pre-wrap' }}>{aiAnswer}</pre>}
        </>
      )}

      {tab === 'midia' && (
        <>
          <p>
            Configure a TV e a rádio ao vivo da igreja e cadastre vídeos, áudios
            e episódios de podcast. Eles aparecem nas páginas públicas{' '}
            <a href="/tv">TV</a>, <a href="/radio">Rádio</a> e <a href="/podcast">Podcast</a>{' '}
            (com <code>?igreja={church?.slug}</code> mostra só os da sua igreja).
          </p>

          <h3>TV ao vivo (YouTube)</h3>
          <form onSubmit={(e) => { e.preventDefault(); saveChannel('tv', tvTitle, tvLiveUrl, tvIsLive); }}>
            <label>Título da transmissão<input value={tvTitle} onChange={(e) => setTvTitle(e.target.value)} placeholder="Ex.: Culto de domingo ao vivo" /></label>
            <label>
              Link do YouTube ao vivo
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
              Estamos ao vivo agora
            </label>
            <button className="btn" type="submit">Salvar TV ao vivo</button>
          </form>

          <h3>Rádio ao vivo (stream de áudio)</h3>
          <form onSubmit={(e) => { e.preventDefault(); saveChannel('radio', radioTitle, radioStreamUrl, radioIsLive, radioSpotifyUrl, radioYoutubeMusicUrl); }}>
            <label>Título da rádio<input value={radioTitle} onChange={(e) => setRadioTitle(e.target.value)} placeholder="Ex.: Rádio Reino360" /></label>
            <label>
              Endereço do stream (URL do áudio ao vivo)
              <input
                value={radioStreamUrl}
                onChange={(e) => setRadioStreamUrl(e.target.value)}
                placeholder="Ex.: https://stream.exemplo.com/radio.mp3"
              />
            </label>
            <label>
              Vídeo de louvor do YouTube (músicas inteiras)
              <input
                value={radioYoutubeMusicUrl}
                onChange={(e) => setRadioYoutubeMusicUrl(e.target.value)}
                placeholder="Ex.: https://www.youtube.com/watch?v=FFf1KgRoGbI"
              />
            </label>
            <p className="muted">
              Cole o link do vídeo (ou playlist) de louvor da igreja no
              YouTube — as músicas tocam inteiras, sem precisar entrar em
              nenhuma conta. Sem preencher, vale o vídeo de exemplo do portal.
            </p>
            <label>
              Playlist de louvor do Spotify
              <input
                value={radioSpotifyUrl}
                onChange={(e) => setRadioSpotifyUrl(e.target.value)}
                placeholder="Ex.: https://open.spotify.com/playlist/061jx8DxM6A8V0qEQFxGT3"
              />
            </label>
            <p className="muted">
              Cole o link da playlist de louvor da igreja (ou o ID dela). Ela
              aparece na página da rádio. Sem preencher, vale a playlist de
              exemplo do portal.
            </p>
            <label>
              <input
                type="checkbox"
                checked={radioIsLive}
                onChange={(e) => setRadioIsLive(e.target.checked)}
                style={{ width: 'auto' }}
              />{' '}
              Estamos no ar agora
            </label>
            <button className="btn" type="submit">Salvar rádio ao vivo</button>
          </form>

          <h3>Vídeo ou áudio gravado</h3>
          <form onSubmit={(e) => { e.preventDefault(); insert('media_items', { kind: itemKind, title: itemTitle, description: itemDesc, media_url: itemUrl }); setItemTitle(''); setItemDesc(''); setItemUrl(''); }}>
            <label>
              Tipo
              <select value={itemKind} onChange={(e) => setItemKind(e.target.value as typeof itemKind)}>
                <option value="video">Vídeo (TV)</option>
                <option value="audio">Áudio (Rádio)</option>
              </select>
            </label>
            <label>Título<input value={itemTitle} onChange={(e) => setItemTitle(e.target.value)} required /></label>
            <label>Descrição<input value={itemDesc} onChange={(e) => setItemDesc(e.target.value)} /></label>
            <label>Link do vídeo/áudio (YouTube ou arquivo mp4/mp3)<input value={itemUrl} onChange={(e) => setItemUrl(e.target.value)} required /></label>
            <button className="btn" type="submit">Cadastrar</button>
          </form>
          {mediaItems.map((item) => (
            <div className="card" key={item.id}>
              <h3>{item.title}</h3>
              <p className="muted">{item.kind === 'video' ? 'Vídeo' : 'Áudio'} — {item.media_url}</p>
              <button className="btn secondary" type="button" onClick={() => deleteMedia('media_items', item.id)}>Remover</button>
            </div>
          ))}

          <h3>Episódio de podcast</h3>
          <form onSubmit={(e) => { e.preventDefault(); insert('podcast_episodes', { title: epTitle, description: epDesc, media_url: epUrl, media_kind: epKind }); setEpTitle(''); setEpDesc(''); setEpUrl(''); }}>
            <label>
              Tipo
              <select value={epKind} onChange={(e) => setEpKind(e.target.value as typeof epKind)}>
                <option value="audio">Áudio</option>
                <option value="video">Vídeo</option>
              </select>
            </label>
            <label>Título do episódio<input value={epTitle} onChange={(e) => setEpTitle(e.target.value)} required /></label>
            <label>Descrição<input value={epDesc} onChange={(e) => setEpDesc(e.target.value)} /></label>
            <label>Link do episódio (YouTube, arquivo mp3/mp4 ou outro)<input value={epUrl} onChange={(e) => setEpUrl(e.target.value)} required /></label>
            <button className="btn" type="submit">Cadastrar episódio</button>
          </form>
          {podcastEps.map((ep) => (
            <div className="card" key={ep.id}>
              <h3>{ep.title}</h3>
              <p className="muted">{ep.media_kind === 'video' ? 'Vídeo' : 'Áudio'} — {ep.media_url}</p>
              <button className="btn secondary" type="button" onClick={() => deleteMedia('podcast_episodes', ep.id)}>Remover</button>
            </div>
          ))}
        </>
      )}
    </>
  );
}
