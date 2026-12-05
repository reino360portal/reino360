import type { Metadata } from 'next';
import Link from 'next/link';
import InstallApp from '../components/InstallApp';
import './globals.css';

export const metadata: Metadata = {
  title: 'Reino360 — Ecossistema Cristão',
  description:
    'Portal multi-igreja: comunicação, gestão, discipulado, finanças, eventos, atendimento pastoral e IA em um só lugar.',
  manifest: '/manifest.json',
  themeColor: '#121a45',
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
            <Link href="/">Início</Link>
            <Link href="/igrejas">Igrejas</Link>
            <Link href="/tv">TV</Link>
            <Link href="/radio">Rádio</Link>
            <Link href="/podcast">Podcast</Link>
            <Link href="/estudos">Estudos</Link>
            <Link href="/noticias">Notícias</Link>
            <Link href="/artigos">Artigos</Link>
            <Link href="/produtos">Produtos</Link>
            <Link href="/livro">Livro</Link>
            <Link href="/anuncios">Anúncios</Link>
            <Link href="/aconselhamento">Aconselhamento</Link>
            <Link href="/chat">Chat da comunidade</Link>
            <Link href="/cadastrar-igreja">Criar página da igreja</Link>
            <Link href="/painel">Painel da igreja</Link>
            <Link href="/entrar">Entrar</Link>
          </nav>
          <InstallApp />
        </header>
        <main>{children}</main>
        <footer className="site">
          <p>Reino360 — Unindo igrejas e famílias através do amor de Cristo.</p>
          <p className="muted">Visitante é grátis. A igreja paga para criar sua página no portal.</p>
        </footer>
      </body>
    </html>
  );
}
