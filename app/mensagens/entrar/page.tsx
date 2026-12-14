'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSupabase, isSupabaseConfigured } from '../../../lib/supabase';

export default function MensagensEntrarPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [modo, setModo] = useState<'login' | 'signup'>('login');
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    setAviso('');
    if (!isSupabaseConfigured()) {
      setErro('O mensageiro ainda não foi ativado. Tente de novo mais tarde.');
      return;
    }
    setEnviando(true);
    const supabase = getSupabase();
    if (modo === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
      if (error) {
        setErro('E-mail ou senha inválidos. Confira e tente de novo.');
        setEnviando(false);
        return;
      }
      router.push('/mensagens');
      return;
    }
    const { data, error } = await supabase.auth.signUp({ email, password: senha });
    if (error) {
      setErro(error.message);
      setEnviando(false);
      return;
    }
    if (data.session) {
      router.push('/mensagens');
      return;
    }
    setAviso('Conta criada! Confirme o e-mail que enviamos para você e depois toque em "Já tenho conta" para entrar.');
    setModo('login');
    setEnviando(false);
  }

  return (
    <div className="msg-app">
      <header className="msg-topo">
        <Link href="/mensagens" className="msg-topo-voltar">←</Link>
        <strong>Reino360 Mensagens</strong>
      </header>
      <div className="msg-corpo msg-form">
        <h1>{modo === 'login' ? 'Entrar' : 'Criar conta'}</h1>
        <p className="muted">
          {modo === 'login'
            ? 'Entre com o e-mail e a senha da sua conta do mensageiro.'
            : 'Crie sua conta grátis. Depois você escolhe seu nome e seu @usuário.'}
        </p>
        <form onSubmit={submit}>
          <label>
            E-mail
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label>
            Senha
            <input
              type={mostrarSenha ? 'text' : 'password'}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              minLength={6}
              required
            />
          </label>
          <label className="mostrar-senha">
            <input type="checkbox" checked={mostrarSenha} onChange={(e) => setMostrarSenha(e.target.checked)} />{' '}
            Mostrar senha
          </label>
          {erro && <p className="error">{erro}</p>}
          {aviso && <p className="notice">{aviso}</p>}
          <button className="btn" type="submit" disabled={enviando}>
            {enviando ? 'Aguarde...' : modo === 'login' ? 'Entrar' : 'Criar conta'}
          </button>{' '}
          <button
            className="btn secondary"
            type="button"
            onClick={() => {
              setModo(modo === 'login' ? 'signup' : 'login');
              setErro('');
              setAviso('');
            }}
          >
            {modo === 'login' ? 'Criar uma conta' : 'Já tenho conta'}
          </button>
        </form>
      </div>
    </div>
  );
}
