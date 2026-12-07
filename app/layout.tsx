import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import MenuNav from '../components/MenuNav';
import ContadorOnline from '../components/ContadorOnline';
import RegistrarInstalacao from '../components/RegistrarInstalacao';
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
        <header className="site">
          <MenuNav />
        </header>
        <main>{children}</main>
        <footer className="site">
          <p>Reino360 — Unindo igrejas e famílias através do amor de Cristo.</p>
          <p className="muted">Visitante é grátis. A igreja paga para criar sua página no portal.</p>
          <p className="muted">
            <a href="/termos">Termos de Uso</a> · <a href="/privacidade">Política de Privacidade</a>
          </p>
        </footer>
        <ContadorOnline />
        <RegistrarInstalacao />
        <Analytics />
      </body>
    </html>
  );
}
