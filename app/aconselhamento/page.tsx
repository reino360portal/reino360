'use client';

import { useEffect, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { getChurchBySlug, listChurches } from '../../lib/churches';
import type { Church } from '../../lib/types';

// Aconselhamento Pastoral: atendimento gratuito e confidencial, feito por
// pastores da igreja que o visitante escolher. O pedido só é visto pela
// igreja escolhida — nunca é público.
// Para pedir aconselhamento com uma igreja específica, use
// /aconselhamento?igreja=slug-da-igreja.
const TEMAS = [
  'Família',
  'Casamento e relacionamento',
  'Luto',
  'Ansiedade e medo',
  'Finanças',
  'Fé e vida espiritual',
  'Outro',
];

export default function AconselhamentoPage({ searchParams }: { searchParams?: { igreja?: string } }) {
  const [churches, setChurches] = useState<Church[]>([]);
  const [churchId, setChurchId] = useState('');
  const [nome, setNome] = useState('');
  const [contato, setContato] = useState('');
  const [assunto, setAssunto] = useState(TEMAS[0]);
  const [mensagem, setMensagem] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured()) return;
      const list = await listChurches();
      setChurches(list);
      if (searchParams?.igreja) {
        const c = await getChurchBySlug(searchParams.igreja);
        if (c) setChurchId(c.id);
      }
      if (!searchParams?.igreja && list.length > 0) setChurchId(list[0].id);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error: err } = await getSupabase().from('counseling_requests').insert({
      church_id: churchId,
      nome: nome.trim() || null,
      contato: contato.trim() || null,
      assunto,
      mensagem: mensagem.trim(),
    });
    setLoading(false);
    if (err) {
      setError('Não foi possível enviar o pedido agora. Tente novamente mais tarde.');
      return;
    }
    setDone(true);
  }

  if (!isSupabaseConfigured()) {
    return (
      <>
        <h1>Aconselhamento Pastoral</h1>
        <p className="lead">
          Um espaço de escuta, oração e cuidado — gratuito e confidencial,
          com pastores das igrejas do portal.
        </p>
        <p className="notice">
          O aconselhamento ainda não está disponível: o portal precisa conectar
          o banco de dados primeiro. Volte em breve.
        </p>
      </>
    );
  }

  return (
    <>
      <h1>Aconselhamento Pastoral</h1>
      <p className="lead">
        Você não precisa enfrentar isso sozinho. Fale com um pastor: o
        atendimento é gratuito, confidencial e feito com amor e oração.
      </p>
      <p>
        Escolha a igreja, conte o que está no seu coração e um pastor daquela
        igreja entrará em contato com você. Nenhum pedido é publicado nem
        compartilhado com outras pessoas.
      </p>

      <h2>Temas que você pode trazer</h2>
      <div className="grid">
        {TEMAS.map((t) => (
          <div className="card" key={t}>
            <h3>{t}</h3>
          </div>
        ))}
      </div>

      <h2>Pedir aconselhamento</h2>
      <p className="notice">
        Seu pedido é confidencial: só a igreja escolhida pode vê-lo.
      </p>

      {done ? (
        <p className="notice">
          Pedido enviado. Um pastor da igreja entrará em contato com você.
        </p>
      ) : churches.length === 0 ? (
        <p className="notice">Nenhuma igreja cadastrada ainda.</p>
      ) : (
        <form onSubmit={submit}>
          <label>
            Igreja
            <select value={churchId} onChange={(e) => setChurchId(e.target.value)} required>
              {churches.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                  {c.city ? ` — ${c.city}` : ''}
                  {c.state ? `/${c.state}` : ''}
                </option>
              ))}
            </select>
          </label>
          <label>
            Seu nome
            <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como podemos te chamar?" />
          </label>
          <label>
            Contato (WhatsApp ou e-mail)
            <input value={contato} onChange={(e) => setContato(e.target.value)} placeholder="Para o pastor te responder" />
          </label>
          <label>
            Assunto
            <select value={assunto} onChange={(e) => setAssunto(e.target.value)}>
              {TEMAS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>
            Sua mensagem
            <textarea
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              rows={5}
              required
              placeholder="Conte, com suas palavras, o que você está vivendo e como podemos ajudar em oração."
            />
          </label>
          {error && <p className="error">{error}</p>}
          <button className="btn" type="submit" disabled={loading}>
            {loading ? 'Enviando…' : 'Enviar pedido de aconselhamento'}
          </button>
        </form>
      )}
    </>
  );
}
