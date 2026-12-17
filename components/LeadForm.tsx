'use client';

import { useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../lib/supabase';
import { useLang } from '../lib/i18n';

export default function LeadForm() {
  const { lang, t } = useLang();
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
      setError(t('lead.erroBanco'));
      return;
    }
    const { error: err } = await getSupabase().from('leads').insert({
      name,
      email,
      church_name: churchName || null,
      plan_interest: planInterest,
    });
    if (err) setError(t('lead.erroRegistrar'));
    else setDone(true);
  }

  if (done) return <p className="notice">{t('lead.sucesso')}</p>;

  return (
    <form onSubmit={submit}>
      <h3>{t('lead.titulo')}</h3>
      <label>{t('lead.nome')}<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
      <label>{t('lead.email')}<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
      <label>{t('lead.igreja')}<input value={churchName} onChange={(e) => setChurchName(e.target.value)} /></label>
      <label>
        {t('lead.plano')}
        <select value={planInterest} onChange={(e) => setPlanInterest(e.target.value)}>
          <option value="pro">Pro — {lang === 'en' ? 'R$ 29.99/month' : 'R$ 29,99/mês'}</option>
          <option value="master">Master — {lang === 'en' ? 'R$ 59.99/month' : 'R$ 59,99/mês'}</option>
        </select>
      </label>
      {error && <p className="error">{error}</p>}
      <button className="btn" type="submit">{t('lead.registrar')}</button>
    </form>
  );
}
