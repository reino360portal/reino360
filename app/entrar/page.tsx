'use client';

import { useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '../../lib/supabase';

export default function EntrarPage() {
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
      setError('Login ainda sem banco configurado. Veja o README para conectar o Supabase.');
      return;
    }
    const supabase = getSupabase();
    const { error: err } =
      mode === 'login'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });
    if (err) setError(err.message);
    else setMessage(mode === 'login' ? 'Login feito. Vá para o Painel da igreja.' : 'Conta criada. Confirme o e-mail e depois entre.');
  }

  return (
    <>
      <h1>Entrar</h1>
      <p>Login da igreja (quem criou a página). O visitante não precisa de login para passear pelo portal e usar o chat da comunidade.</p>
      <form onSubmit={submit}>
        <label>E-mail<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label>Senha<input type={mostrarSenha ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        <label className="mostrar-senha"><input type="checkbox" checked={mostrarSenha} onChange={(e) => setMostrarSenha(e.target.checked)} /> Mostrar senha</label>
        {error && <p className="error">{error}</p>}
        {message && <p className="notice">{message}</p>}
        <button className="btn" type="submit">{mode === 'login' ? 'Entrar' : 'Criar conta'}</button>{' '}
        <button className="btn secondary" type="button" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
          {mode === 'login' ? 'Criar uma conta' : 'Já tenho conta'}
        </button>
      </form>
    </>
  );
}
