'use client';

import { useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';
import { useLang } from '../../lib/i18n';

export default function EntrarPage() {
  const { t } = useLang();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setMessage('');
    if (!isSupabaseConfigured()) {
      setError(t('entrar.erroBanco'));
      return;
    }
    const supabase = getSupabase();
    const { error: err } =
      mode === 'login'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });
    if (err) setError(err.message);
    else setMessage(mode === 'login' ? t('entrar.loginFeito') : t('entrar.contaCriada'));
  }

  return (
    <>
      <h1>{t('entrar.titulo')}</h1>
      <p>{t('entrar.intro')}</p>
      <form onSubmit={submit}>
        <label>{t('entrar.email')}<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label>{t('entrar.senha')}<input type={mostrarSenha ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        <label className="mostrar-senha"><input type="checkbox" checked={mostrarSenha} onChange={(e) => setMostrarSenha(e.target.checked)} /> {t('entrar.mostrarSenha')}</label>
        {error && <p className="error">{error}</p>}
        {message && <p className="notice">{message}</p>}
        <button className="btn" type="submit">{mode === 'login' ? t('entrar.entrar') : t('entrar.criarConta')}</button>{' '}
        <button className="btn secondary" type="button" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
          {mode === 'login' ? t('entrar.criarUmaConta') : t('entrar.jaTenhoConta')}
        </button>
      </form>
    </>
  );
}
