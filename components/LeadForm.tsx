'use client';

import { useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../lib/supabase';

export default function LeadForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [churchName, setChurchName] = useState('');
  const [planInterest, setPlanInterest] = useState('pro');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!isSupabaseConfigured()) {
      setError('Formulário ainda sem banco configurado. Fale com a igreja pelo chat da comunidade.');
      return;
    }
    const { error: err } = await getSupabase().from('leads').insert({
      name,
      email,
      church_name: churchName || null,
      plan_interest: planInterest,
    });
    if (err) setError('Não foi possível registrar. Tente novamente.');
    else setDone(true);
  }

  if (done) return <p className="notice">Interesse registrado! Em breve entraremos em contato.</p>;

  return (
    <form onSubmit={submit}>
      <h3>Quero criar a página da minha igreja</h3>
      <label>Seu nome<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
      <label>E-mail<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
      <label>Nome da igreja<input value={churchName} onChange={(e) => setChurchName(e.target.value)} /></label>
      <label>
        Plano de interesse
        <select value={planInterest} onChange={(e) => setPlanInterest(e.target.value)}>
          <option value="pro">Pro — R$ 29,99/mês</option>
          <option value="master">Master — R$ 59,99/mês</option>
        </select>
      </label>
      {error && <p className="error">{error}</p>}
      <button className="btn" type="submit">Registrar interesse</button>
    </form>
  );
}
