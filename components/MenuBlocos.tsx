'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { useLang } from '../lib/i18n';

// Grade de blocos do menu principal (ícone em cima, nome embaixo).
// Na página inicial ela aparece LOGO ABAIXO DA CAPA (pedido do
// Waldir em 2026-12-06: abrir o portal e ver a capa na hora); nas
// demais páginas, aparece no topo, dentro do cabeçalho (MenuNav).
// Ícones em linha dourada (estilo do modelo que o Waldir aprovou
// em 2026-12-06), pequenos, no lugar dos emojis.

function I({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const ICO = {
  inicio: (
    <I>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6.5 9.8V20h11V9.8" />
    </I>
  ),
  igrejas: (
    <I>
      <circle cx="9" cy="8.2" r="3.4" />
      <path d="M3.8 19.4c.7-3.1 2.7-4.7 5.2-4.7s4.5 1.6 5.2 4.7" />
      <circle cx="17.2" cy="9.2" r="2.7" />
      <path d="M16.4 14.9c2.1.3 3.4 1.7 3.9 4.1" />
    </I>
  ),
  tv: (
    <I>
      <rect x="3" y="6.5" width="18" height="12.5" rx="2" />
      <path d="m8.5 3 3.5 3.5L15.5 3" />
    </I>
  ),
  radio: (
    <I>
      <rect x="3" y="8.5" width="18" height="11" rx="2" />
      <circle cx="8" cy="14" r="2.1" />
      <path d="M13 11.5h5M13 15h5M6.5 8.5 17 3.8" />
    </I>
  ),
  podcast: (
    <I>
      <rect x="9" y="2.8" width="6" height="11" rx="3" />
      <path d="M5.8 11.2a6.2 6.2 0 0 0 12.4 0M12 17.6V21M8.8 21h6.4" />
    </I>
  ),
  estudos: (
    <I>
      <path d="M12 6.2C10.2 4.8 8 4.2 5.5 4.2v13c2.5 0 4.7.6 6.5 2 1.8-1.4 4-2 6.5-2v-13c-2.5 0-4.7.6-6.5 2z" />
      <path d="M12 6.2v13" />
    </I>
  ),
  noticias: (
    <I>
      <rect x="3.5" y="5" width="14" height="14" rx="1.6" />
      <path d="M6.8 9h6M6.8 12.3h7.4M6.8 15.6h7.4" />
      <path d="M17.5 9.5H20V18a1.6 1.6 0 0 1-1.6 1.6h-.9" />
    </I>
  ),
  artigos: (
    <I>
      <path d="m12 3.5 9 4.7-9 4.7-9-4.7z" />
      <path d="m4.6 12.7 7.4 3.9 7.4-3.9" />
      <path d="m4.6 17 7.4 3.9L19.4 17" />
    </I>
  ),
  produtos: (
    <I>
      <path d="M3 4h2.3l2.2 10.6a1.6 1.6 0 0 0 1.6 1.3h7.9a1.6 1.6 0 0 0 1.6-1.3L20.5 8H6" />
      <circle cx="10" cy="20" r="1.3" />
      <circle cx="17.2" cy="20" r="1.3" />
    </I>
  ),
  livro: (
    <I>
      <rect x="6" y="3" width="13" height="18" rx="1.6" />
      <path d="M9.8 3v18" />
    </I>
  ),
  anuncios: (
    <I>
      <path d="M4 10.2v3.6h2.8L20 18.6V5.4l-13.2 4.8H4z" />
      <path d="M7.2 13.8v3.2a1.9 1.9 0 0 0 3.8 0v-1.9" />
    </I>
  ),
  aconselhamento: (
    <I>
      <path d="M12 20.2S4.8 15.5 4.8 10.3A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 7.2 3.3c0 5.2-7.2 9.9-7.2 9.9z" />
    </I>
  ),
  chat: (
    <I>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v8a1.5 1.5 0 0 1-1.5 1.5H10l-5 4.2v-4.2h-.5A1.5 1.5 0 0 1 4 13.5z" />
      <circle cx="8.2" cy="9.5" r="1.05" fill="currentColor" stroke="none" />
      <circle cx="12" cy="9.5" r="1.05" fill="currentColor" stroke="none" />
      <circle cx="15.8" cy="9.5" r="1.05" fill="currentColor" stroke="none" />
    </I>
  ),
  criar: (
    <I>
      <path d="M12 5.5v13M5.5 12h13" />
    </I>
  ),
  painel: (
    <I>
      <circle cx="8.2" cy="15" r="4.6" />
      <path d="m11.5 11.7 8-8" />
      <path d="m16.8 6.4 2.8 2.8M14.2 9l2.4 2.4" />
    </I>
  ),
  entrar: (
    <I>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M5 20.2c.9-3.7 3.7-5.6 7-5.6s6.1 1.9 7 5.6" />
    </I>
  ),
};

export default function MenuBlocos() {
  const { t } = useLang();
  return (
    <div className="menu-blocos-wrap">
      <nav className="menu-blocos">
        <Link href="/"><span className="nav-ico">{ICO.inicio}</span><span>{t('menu.inicio')}</span></Link>
        <Link href="/igrejas"><span className="nav-ico">{ICO.igrejas}</span><span>{t('menu.igrejas')}</span></Link>
        <Link href="/tv"><span className="nav-ico">{ICO.tv}</span><span>{t('menu.tv')}</span></Link>
        <Link href="/radio"><span className="nav-ico">{ICO.radio}</span><span>{t('menu.radio')}</span></Link>
        <Link href="/podcast"><span className="nav-ico">{ICO.podcast}</span><span>{t('menu.podcast')}</span></Link>
        <Link href="/estudos"><span className="nav-ico">{ICO.estudos}</span><span>{t('menu.estudos')}</span></Link>
        <Link href="/noticias"><span className="nav-ico">{ICO.noticias}</span><span>{t('menu.noticias')}</span></Link>
        <Link href="/artigos"><span className="nav-ico">{ICO.artigos}</span><span>{t('menu.artigos')}</span></Link>
        <Link href="/produtos"><span className="nav-ico">{ICO.produtos}</span><span>{t('menu.produtos')}</span></Link>
        <Link href="/livro"><span className="nav-ico">{ICO.livro}</span><span>{t('menu.livro')}</span></Link>
        <Link href="/anuncios"><span className="nav-ico">{ICO.anuncios}</span><span>{t('menu.anuncios')}</span></Link>
        <Link href="/aconselhamento"><span className="nav-ico">{ICO.aconselhamento}</span><span>{t('menu.aconselhamento')}</span></Link>
        <Link href="/chat"><span className="nav-ico">{ICO.chat}</span><span>{t('menu.chat')}</span></Link>
        <Link className="nav-cta" href="/cadastrar-igreja"><span className="nav-ico">{ICO.criar}</span><span>{t('menu.criar')}</span></Link>
        <Link className="nav-painel" href="/painel"><span className="nav-ico">{ICO.painel}</span><span>{t('menu.painel')}</span></Link>
        <Link className="nav-entrar" href="/entrar"><span className="nav-ico">{ICO.entrar}</span><span>{t('menu.entrar')}</span></Link>
      </nav>
    </div>
  );
}
