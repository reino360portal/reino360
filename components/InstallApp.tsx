'use client';

import { useEffect, useState } from 'react';

// Registra o service worker e mostra o botão "Instalar aplicativo" quando o
// navegador permitir a instalação (Android/Chrome). No iPhone a instalação é
// pelo menu Compartilhar > "Adicionar à Tela de Início".
export default function InstallApp() {
  const [promptEvent, setPromptEvent] = useState<Event & {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: string }>;
  } | null>(null);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPromptEvent(e as typeof promptEvent);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  if (!promptEvent) return null;

  async function instalar() {
    if (!promptEvent) return;
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    if (choice.outcome === 'accepted') setPromptEvent(null);
  }

  return (
    <button className="btn" type="button" onClick={instalar}>
      Instalar aplicativo
    </button>
  );
}
