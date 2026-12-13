'use client';

import { useEffect, useState } from 'react';
import { useLang } from '../lib/i18n';

// Instalar o aplicativo Reino360 (PWA).
//
// O botão fica SEMPRE visível: o evento `beforeinstallprompt` não dispara
// quando o link é aberto dentro do WhatsApp, Instagram ou TikTok (navegador
// dentro do aplicativo), nem no iPhone/Safari, nem se a pessoa já dispensou
// o aviso antes, nem se o app já está instalado. Por isso, quando não há
// prompt nativo, o botão abre um painel com o passo a passo por aparelho.
// Se o aplicativo já estiver instalado, o botão mostra "Aplicativo instalado".

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};

function estaInstalado(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone ===
      true
  );
}

function detectarPlataforma() {
  const ua = typeof navigator === 'undefined' ? '' : navigator.userAgent;
  return {
    ios: /iphone|ipad|ipod/i.test(ua),
    android: /android/i.test(ua),
    noApp:
      /whatsapp|instagram|fban|fbav|tiktok|musical_ly|line|micromessenger/i.test(
        ua,
      ),
  };
}

type Passo = { id: string; titulo: string; passos: string[] };

const PASSOS_ANDROID: Passo = {
  id: 'android',
  titulo: 'No Android (Chrome)',
  passos: [
    'Toque nos 3 pontinhos no canto superior direito.',
    'Toque em "Instalar aplicativo" (ou "Adicionar à tela inicial").',
    'Toque em "Instalar".',
  ],
};

const PASSOS_IPHONE: Passo = {
  id: 'iphone',
  titulo: 'No iPhone (Safari)',
  passos: [
    'Toque no botão Compartilhar (o quadrado com a seta para cima).',
    'Role a lista e toque em "Adicionar à Tela de Início".',
    'Toque em "Adicionar".',
  ],
};

const PASSOS_NO_APP: Passo = {
  id: 'no-app',
  titulo: 'Se abriu dentro do WhatsApp, Instagram ou TikTok',
  passos: [
    'Toque nos 3 pontinhos no canto superior direito.',
    'Toque em "Abrir no Chrome" (ou "Abrir no navegador").',
    'Depois, instale seguindo os passos do Android (ou do iPhone).',
  ],
};

function useInstalar() {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(
    null,
  );
  const [instalado, setInstalado] = useState(false);
  const [mostrarPassos, setMostrarPassos] = useState(false);

  useEffect(() => {
    setInstalado(estaInstalado());
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPromptEvent(e as InstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalado(true);
      setPromptEvent(null);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  async function instalar() {
    if (instalado) return;
    if (promptEvent) {
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        setPromptEvent(null);
        if (choice.outcome === 'accepted') {
          setInstalado(true);
          return;
        }
        // Dispensou o aviso: o prompt não volta — mostra o passo a passo.
        setMostrarPassos(true);
        return;
      } catch {
        setPromptEvent(null);
      }
    }
    // Sem prompt nativo (WhatsApp, Instagram, TikTok, iPhone, aviso
    // dispensado): mostra o passo a passo por aparelho.
    setMostrarPassos(true);
  }

  return { promptEvent, instalado, mostrarPassos, setMostrarPassos, instalar };
}

function PainelPassos({ fechar }: { fechar: () => void }) {
  const { ios, noApp } = detectarPlataforma();
  // O bloco do aparelho da pessoa vem primeiro.
  const blocos = [PASSOS_ANDROID, PASSOS_IPHONE, PASSOS_NO_APP].sort((a, b) => {
    const ordem = (id: string) =>
      id === 'no-app' && noApp ? 0 : id === 'iphone' && ios ? 1 : id === 'android' && !ios ? 1 : 2;
    return ordem(a.id) - ordem(b.id);
  });

  return (
    <div
      className="install-overlay"
      role="dialog"
      aria-label="Como instalar o aplicativo Reino360"
      onClick={fechar}
    >
      <div className="install-panel" onClick={(e) => e.stopPropagation()}>
        <h2>Como instalar o aplicativo Reino360</h2>
        <p>
          O aplicativo é grátis e abre o portal direto na tela do celular, sem
          precisar digitar o endereço. Escolha o seu caso:
        </p>
        {blocos.map((b) => (
          <div className="install-passos" key={b.id}>
            <h3>{b.titulo}</h3>
            <ol>
              {b.passos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
          </div>
        ))}
        <button className="btn" type="button" onClick={fechar}>
          Fechar
        </button>
      </div>
    </div>
  );
}

function BotaoInstalar({
  instalar,
  instalado,
}: {
  instalar: () => void;
  instalado: boolean;
}) {
  const { t } = useLang();
  if (instalado) {
    return (
      <button className="btn instalado" type="button" disabled>
        {t('instalar.instalado')}
      </button>
    );
  }
  return (
    <button className="btn" type="button" onClick={instalar}>
      {t('instalar.botao')}
    </button>
  );
}

// Botão do cabeçalho (sempre visível). Registra o service worker.
export default function InstallApp() {
  const { instalado, mostrarPassos, setMostrarPassos, instalar } =
    useInstalar();

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  return (
    <>
      <BotaoInstalar instalar={instalar} instalado={instalado} />
      {mostrarPassos ? (
        <PainelPassos fechar={() => setMostrarPassos(false)} />
      ) : null}
    </>
  );
}

// Cartão bem visível na página inicial, com o ícone do aplicativo.
export function InstallAppCard() {
  const { instalado, mostrarPassos, setMostrarPassos, instalar } =
    useInstalar();
  const { t } = useLang();

  return (
    <section className="install-card" aria-label="Instalar o aplicativo Reino360">
      <div className="install-linha-topo">
        <img
          src="/icon-192.png"
          alt="Ícone do aplicativo Reino360"
          width={84}
          height={84}
        />
        <div className="install-divisor" aria-hidden="true" />
        <div className="install-titulo-bloco">
          <h2>{t('instalar.titulo')}</h2>
          <div className="install-logo-texto">
            REINO<span>360</span>
          </div>
          <svg
            className="install-swoosh"
            viewBox="0 0 240 12"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M2 2 Q 120 15 238 1 L 238 4 Q 120 17 2 6 Z" fill="#f5c542" />
          </svg>
        </div>
      </div>
      <p className="install-desc">
        {t('instalar.texto')}
      </p>
      {instalado ? (
        <button className="install-baixar" type="button" disabled>
          {t('instalar.instalado')}
        </button>
      ) : (
        <button className="install-baixar" type="button" onClick={instalar}>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v11" />
            <path d="M6 9l6 6 6-6" />
            <path d="M4 20h16" />
          </svg>
          <span className="install-baixar-divisor" aria-hidden="true" />
          Baixar o Aplicativo
        </button>
      )}
      {mostrarPassos ? (
        <PainelPassos fechar={() => setMostrarPassos(false)} />
      ) : null}
    </section>
  );
}
