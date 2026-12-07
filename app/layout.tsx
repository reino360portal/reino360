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
          <div className="header-top">
            <Link className="logo" href="/">
              REINO<span>360</span>
            </Link>
            <InstallApp />
          </div>
          <nav>
            <Link href="/"><span className="nav-ico">🏠</span><span>Início</span></Link>
            <Link href="/igrejas"><span className="nav-ico">⛪</span><span>Igrejas</span></Link>
            <Link href="/tv"><span className="nav-ico">📺</span><span>TV</span></Link>
            <Link href="/radio"><span className="nav-ico">📻</span><span>Rádio</span></Link>
            <Link href="/podcast"><span className="nav-ico">🎙️</span><span>Podcast</span></Link>
            <Link href="/estudos"><span className="nav-ico">📖</span><span>Estudos</span></Link>
            <Link href="/noticias"><span className="nav-ico">📰</span><span>Notícias</span></Link>
            <Link href="/artigos"><span className="nav-ico">✍️</span><span>Artigos</span></Link>
            <Link href="/produtos"><span className="nav-ico">🛍️</span><span>Produtos</span></Link>
            <Link href="/livro"><span className="nav-ico">📚</span><span>Livro</span></Link>
            <Link href="/anuncios"><span className="nav-ico">📣</span><span>Anúncios</span></Link>
            <Link href="/aconselhamento"><span className="nav-ico">🤲</span><span>Aconselhamento</span></Link>
            <Link href="/chat"><span className="nav-ico">💬</span><span>Chat da comunidade</span></Link>
            <Link className="nav-cta" href="/cadastrar-igreja"><span className="nav-ico">✨</span><span>Criar página da igreja</span></Link>
            <Link className="nav-painel" href="/painel"><span className="nav-ico">🔑</span><span>Painel da igreja</span></Link>
            <Link className="nav-entrar" href="/entrar"><span className="nav-ico">👤</span><span>Entrar</span></Link>
          </nav>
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
