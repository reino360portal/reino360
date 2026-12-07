'use client';

import { useEffect } from 'react';
import { getSupabase, isSupabaseConfigured } from '../lib/supabase';

// Detector de instalação do aplicativo (PWA) — pedido do Waldir em
// 2026-12-07: contar quantos aplicativos do Reino360 foram instalados.
// Como funciona:
//  - Android/Chrome: o navegador dispara o evento "appinstalled" na hora
//    em que a pessoa instala. Contamos 1 instalação nesse momento.
//  - iPhone (Adicionar à Tela de Início): não existe esse evento, então
//    contamos na PRIMEIRA abertura do portal já em modo aplicativo
//    (tela cheia, sem a barra do navegador).
// Uma trava no aparelho (localStorage) garante 1 contagem por aparelho/
// navegador. Ao registrar, avisamos a página pelo evento
// "reino360-instalou" (com o novo total) para o selo de presença
// atualizar o número na hora. Não mostra nada na tela.
const CHAVE_TRAVA = 'reino360-app-instalado';

export default function RegistrarInstalacao() {
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    if (localStorage.getItem(CHAVE_TRAVA)) return;

    let cancelado = false;

    async function registrar() {
      if (cancelado) return;
      if (localStorage.getItem(CHAVE_TRAVA)) return;
      // Marca a trava ANTES de chamar o banco, para o outro caminho de
      // detecção (evento x abertura em modo app) não contar em dobro.
      localStorage.setItem(CHAVE_TRAVA, '1');
      const supabase = getSupabase();
      const { data, error } = await supabase.rpc('registrar_instalacao');
      if (!error && typeof data === 'number') {
        window.dispatchEvent(
          new CustomEvent('reino360-instalou', { detail: { total: data } }),
        );
      }
    }

    // Caminho 1: instalação pelo navegador (Android/Chrome).
    window.addEventListener('appinstalled', registrar);

    // Caminho 2: portal aberto em modo aplicativo (cobre o iPhone).
    const emModoApp =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    if (emModoApp) {
      void registrar();
    }

    return () => {
      cancelado = true;
      window.removeEventListener('appinstalled', registrar);
    };
  }, []);

  return null;
}
