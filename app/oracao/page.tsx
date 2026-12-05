'use client';

import { useEffect, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { listChurches } from '../../lib/churches';
import type { Church } from '../../lib/types';

// Pedidos de Oração: qualquer visitante envia o pedido para a igreja que
// escolher. O pedido nasce privado (is_public = false) e só a igreja
// escolhida o vê, na aba Orações do painel. A inserção pública já é
// permitida pela política RLS "anyone insert prayer" do schema.sql.
export default function OracaoPage() {
  const [churches, setChurches] = useState<Church[]>([]);
  const [churchId, setChurchId] = useState('');
  const [nome, setNome] = useState('');
  const [assunto, setAssunto] = useState('');
  const [pedido, setPedido] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured()) return;
      const list = await listChurches();
      setChurches(list);
      if (list.length > 0) setChurchId(list[0].id);
    })();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error: err } = await getSupabase().from('prayer_requests').insert({
      church_id: churchId,
      author_name: nome.trim() || null,
      title: assunto.trim(),
      content: pedido.trim(),
      is_public: false,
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
        <h1>Pedidos de Oração</h1>
        <p className="lead">
          Envie o seu pedido de oração para a igreja que você escolher.
        </p>
        <p className="notice">
          Os pedidos de oração ainda não estão disponíveis: o portal precisa
          conectar o banco de dados primeiro. Volte em breve.
        </p>
      </>
    );
  }

  return (
    <>
      <h1>Pedidos de Oração</h1>
      <p className="lead">
        Conte o seu motivo de oração — a igreja que você escolher vai orar
        por você.
      </p>
      <p className="notice">
        Seu pedido é privado: só a igreja escolhida pode vê-lo, na aba
        Orações do painel dela. Ele nunca é publicado no portal.
      </p>

      {done ? (
        <p className="notice">
          Pedido enviado. A igreja vai orar por você — Deus ouve cada oração.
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
            <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como podemos te chamar? (opcional)" />
          </label>
          <label>
            Assunto
            <input value={assunto} onChange={(e) => setAssunto(e.target.value)} required placeholder="Ex.: saúde da minha mãe, emprego, família" />
          </label>
          <label>
            Seu pedido de oração
            <textarea
              value={pedido}
              onChange={(e) => setPedido(e.target.value)}
              rows={5}
              required
              placeholder="Escreva o seu pedido com as suas palavras."
            />
          </label>
          {error && <p className="error">{error}</p>}
          <button className="btn" type="submit" disabled={loading}>
            {loading ? 'Enviando…' : 'Enviar pedido de oração'}
          </button>
        </form>
      )}
    </>
  );
}
