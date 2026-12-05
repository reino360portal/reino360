import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Reino360 — Ecossistema Cristão',
  description:
    'Portal multi-igreja: comunicação, gestão, discipulado, finanças, eventos, atendimento pastoral e IA em um só lugar.',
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
            <Link href="/produtos">Produtos</Link>
            <Link href="/aconselhamento">Aconselhamento</Link>
            <Link href="/chat">Chat da comunidade</Link>
            <Link href="/cadastrar-igreja">Criar página da igreja</Link>
            <Link href="/painel">Painel da igreja</Link>
            <Link href="/entrar">Entrar</Link>
          </nav>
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
