'use client';

import { useEffect, useMemo, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { formatBRL, PLANS, type Church, type FinanceEntry, type Member, type PrayerRequest, type Sermon, type Visitor, type ChurchEvent } from '../../lib/types';

type Tab = 'resumo' | 'membros' | 'visitantes' | 'oracoes' | 'eventos' | 'sermoes' | 'financas' | 'mural' | 'chat' | 'ia';

const TABS: { id: Tab; label: string }[] = [
  { id: 'resumo', label: 'Visão geral' },
  { id: 'membros', label: 'Membros' },
  { id: 'visitantes', label: 'Visitantes' },
  { id: 'oracoes', label: 'Orações' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'sermoes', label: 'Sermões' },
  { id: 'financas', label: 'Finanças' },
  { id: 'mural', label: 'Mural' },
  { id: 'chat', label: 'Chat interno' },
  { id: 'ia', label: 'IA pastoral' },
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
  const [events, setEvents] = useState<ChurchEvent[]>([]);
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [finance, setFinance] = useState<FinanceEntry[]>([]);
  const [announcements, setAnnouncements] = useState<{ id: string; title: string; content: string }[]>([]);
  const [chatMessages, setChatMessages] = useState<{ id: string; author_name: string; content: string; created_at: string }[]>([]);

  // formulários simples
  const [memberName, setMemberName] = useState('');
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
  const [chatName, setChatName] = useState('');
  const [chatContent, setChatContent] = useState('');
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');

  const church = churches.find((c) => c.id === churchId);

  async function loadAll(id: string) {
    const sb = getSupabase();
    const [m, v, p, e, s, f, a, cm] = await Promise.all([
      sb.from('members').select('*').eq('church_id', id).order('name'),
      sb.from('visitors').select('*').eq('church_id', id).order('created_at', { ascending: false }),
      sb.from('prayer_requests').select('*').eq('church_id', id).order('created_at', { ascending: false }),
      sb.from('events').select('*').eq('church_id', id).order('starts_at'),
      sb.from('sermons').select('*').eq('church_id', id).order('created_at', { ascending: false }),
      sb.from('finance_entries').select('*').eq('church_id', id).order('entry_date', { ascending: false }),
      sb.from('announcements').select('*').eq('church_id', id).order('created_at', { ascending: false }),
      sb.from('messages').select('*').eq('church_id', id).eq('scope', 'interno').order('created_at', { ascending: false }).limit(50),
    ]);
    if (m.data) setMembers(m.data as Member[]);
    if (v.data) setVisitors(v.data as Visitor[]);
    if (p.data) setPrayers(p.data as PrayerRequest[]);
    if (e.data) setEvents(e.data as ChurchEvent[]);
    if (s.data) setSermons(s.data as Sermon[]);
    if (f.data) setFinance(f.data as FinanceEntry[]);
    if (a.data) setAnnouncements(a.data);
    if (cm.data) setChatMessages(cm.data);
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

      {tab === 'resumo' && church && (
        <div className="grid">
          <div className="card"><h3>Membros ativos</h3><p className="price">{members.filter((m) => m.active).length}</p></div>
          <div className="card"><h3>Visitantes</h3><p className="price">{visitors.length}</p></div>
          <div className="card"><h3>Pedidos de oração</h3><p className="price">{prayers.length}</p></div>
          <div className="card"><h3>Saldo do mês</h3><p className="price">{formatBRL(totals.saldo)}</p></div>
        </div>
      )}

      {tab === 'membros' && (
        <>
          <form onSubmit={(e) => { e.preventDefault(); insert('members', { name: memberName }); setMemberName(''); }}>
            <label>Nome do membro<input value={memberName} onChange={(e) => setMemberName(e.target.value)} required /></label>
            <button className="btn" type="submit">Adicionar membro</button>
          </form>
          <table><thead><tr><th>Nome</th><th>E-mail</th><th>Ativo</th></tr></thead><tbody>
            {members.map((m) => (<tr key={m.id}><td>{m.name}</td><td>{m.email || '—'}</td><td>{m.active ? 'Sim' : 'Não'}</td></tr>))}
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
    </>
  );
}
