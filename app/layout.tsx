import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import MenuNav from '../components/MenuNav';
import SiteFooter from '../components/SiteFooter';
import ContadorOnline from '../components/ContadorOnline';
import RegistrarInstalacao from '../components/RegistrarInstalacao';
import { LanguageProvider, LanguageToggle } from '../lib/i18n';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.reino360.com.br'),
  title: 'Reino360 — Ecossistema Cristão',
  description:
    'Portal cristão multi-igreja: TV, rádio e podcast gospel, devocional diário, estudos bíblicos, notícias, aconselhamento pastoral e loja evangélica. Grátis para visitantes; igrejas criam sua página em um só lugar.',
  keywords: [
    'igreja',
    'portal cristão',
    'devocional diário',
    'TV gospel',
    'rádio gospel',
    'estudos bíblicos',
    'Bíblias',
    'produtos evangélicos',
    'versículo do dia',
    'Reino360',
  ],
  manifest: '/manifest.json',
  themeColor: '#121a45',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://www.reino360.com.br',
    siteName: 'Reino360',
    title: 'Reino360 — Sua igreja em um só lugar',
    description:
      'TV, rádio, podcast, devocional diário, estudos bíblicos e loja evangélica. Tudo grátis para você.',
    images: ['/icon-512.png'],
  },
  twitter: {
    card: 'summary',
    title: 'Reino360 — Sua igreja em um só lugar',
    description:
      'TV, rádio, podcast, devocional diário, estudos bíblicos e loja evangélica. Tudo grátis para você.',
    images: ['/icon-512.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Reino360',
  },
  icons: {
    icon: '/icon-192.png',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <LanguageProvider>
          <header className="site">
            <div className="lang-toggle-wrap">
              <LanguageToggle />
            </div>
            <MenuNav />
          </header>
          <main>{children}</main>
          <SiteFooter />
          <ContadorOnline />
          <RegistrarInstalacao />
          <Analytics />
        </LanguageProvider>
      </body>
    </html>
  );
}
