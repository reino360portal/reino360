'use client';

import { useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { slugify, type ChurchPlan } from '../../lib/types';

// Criar a página da igreja: só para igrejas pagantes (Pro ou Master).
// A cobrança (PIX/cartão) ainda não está implementada — ver README.
// O cadastro cria a igreja com plan_status "pendente" até a assinatura ser confirmada.
export default function CadastrarIgrejaPage() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [plan, setPlan] = useState<ChurchPlan>('pro');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!isSupabaseConfigured()) {
      setError('Banco ainda não configurado. Veja o README para conectar o Supabase.');
      return;
    }
    const supabase = getSupabase();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      setError('Entre primeiro com a conta da igreja (página Entrar) e volte aqui.');
      return;
    }
    const { error: err } = await supabase.from('churches').insert({
      owner_id: userData.user.id,
      name,
      slug: slugify(name),
      city: city || null,
      state: state || null,
      address: address || null,
      description: description || null,
      plan,
      plan_status: 'pendente',
    });
    if (err) setError(err.message || 'Não foi possível criar a página. O nome pode já estar em uso.');
    else setDone(true);
  }

  if (done) {
    return (
      <>
        <h1>Página criada</h1>
        <p className="notice">
          Sua igreja foi cadastrada com status pendente. Para ativar o painel
          completo, confirme a assinatura do plano (a cobrança será ligada em
          etapa futura — ver README). Depois, acesse o Painel da igreja.
        </p>
      </>
    );
  }

  return (
    <>
      <h1>Criar a página da igreja</h1>
      <p>Quem paga é a igreja. Escolha o plano: Pro R$ 29,99/mês ou Master R$ 59,99/mês.</p>
      <form onSubmit={submit}>
        <label>Nome da igreja<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
        <label>Cidade<input value={city} onChange={(e) => setCity(e.target.value)} /></label>
        <label>UF<input value={state} onChange={(e) => setState(e.target.value)} maxLength={2} /></label>
        <label>Endereço<input value={address} onChange={(e) => setAddress(e.target.value)} /></label>
        <label>Descrição<textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} /></label>
        <label>
          Plano
          <select value={plan} onChange={(e) => setPlan(e.target.value as ChurchPlan)}>
            <option value="pro">Pro — R$ 29,99/mês</option>
            <option value="master">Master — R$ 59,99/mês</option>
          </select>
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">Criar página da igreja</button>
      </form>
      <p className="muted">Você precisa estar logado com a conta da igreja antes de criar a página.</p>
    </>
  );
}
