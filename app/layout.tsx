import type { Metadata } from 'next';
import Link from 'next/link';
import InstallApp from '../components/InstallApp';
import ContadorOnline from '../components/ContadorOnline';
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
          <Link className="logo" href="/">
            REINO<span>360</span>
          </Link>
          <nav>
            <Link href="/">🏠 Início</Link>
            <Link href="/igrejas">⛪ Igrejas</Link>
            <Link href="/tv">📺 TV</Link>
            <Link href="/radio">📻 Rádio</Link>
            <Link href="/podcast">🎙️ Podcast</Link>
            <Link href="/estudos">📖 Estudos</Link>
            <Link href="/noticias">📰 Notícias</Link>
            <Link href="/artigos">✍️ Artigos</Link>
            <Link href="/produtos">🛍️ Produtos</Link>
            <Link href="/livro">📚 Livro</Link>
            <Link href="/anuncios">📣 Anúncios</Link>
            <Link href="/aconselhamento">🤲 Aconselhamento</Link>
            <Link href="/chat">💬 Chat da comunidade</Link>
            <Link className="nav-cta" href="/cadastrar-igreja">✨ Criar página da igreja</Link>
            <Link className="nav-painel" href="/painel">🔑 Painel da igreja</Link>
            <Link className="nav-entrar" href="/entrar">Entrar</Link>
          </nav>
          <InstallApp />
        </header>
        <main>{children}</main>
        <footer className="site">
          <p>Reino360 — Unindo igrejas e famílias através do amor de Cristo.</p>
          <p className="muted">Visitante é grátis. A igreja paga para criar sua página no portal.</p>
        </footer>
        <ContadorOnline />
      </body>
    </html>
  );
}
