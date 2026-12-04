'use client';

import { useEffect, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import type { Message } from '../../lib/types';

// Chat da comunidade: grátis, sem login. Qualquer visitante pode participar.
export default function ChatPage() {
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState('');

  async function load() {
    if (!isSupabaseConfigured()) return;
    const { data } = await getSupabase()
      .from('messages')
      .select('*')
      .eq('scope', 'comunidade')
      .order('created_at', { ascending: false })
      .limit(50);
    if (data) setMessages(data as Message[]);
  }

  useEffect(() => {
    load();
  }, []);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!isSupabaseConfigured()) {
      setError('Chat ainda sem banco configurado. Veja o README para conectar o Supabase.');
      return;
    }
    const { error: err } = await getSupabase().from('messages').insert({
      scope: 'comunidade',
      author_name: name,
      content,
    });
    if (err) setError('Não foi possível enviar. Tente novamente.');
    else {
      setContent('');
      load();
    }
  }

  return (
    <>
      <h1>Chat da comunidade</h1>
      <p>Grátis, sem login. Converse com outras igrejas e famílias do Reino360.</p>
      <form onSubmit={send}>
        <label>Seu nome<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
        <label>Mensagem<textarea value={content} onChange={(e) => setContent(e.target.value)} rows={3} required /></label>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">Enviar</button>
      </form>
      {messages.length === 0 ? (
        <p className="muted">Nenhuma mensagem ainda. Seja o primeiro a falar!</p>
      ) : (
        <div className="grid">
          {messages.map((m) => (
            <div className="card" key={m.id}>
              <strong>{m.author_name}</strong>{' '}
              <span className="muted">{new Date(m.created_at).toLocaleString('pt-BR')}</span>
              <p>{m.content}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
