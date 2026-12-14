import type { Metadata } from 'next';

// Reino360 Mensagens: aplicativo SEPARADO do portal (manifest próprio,
// ícone próprio, instalação própria) — baixado somente pelo site.
export const metadata: Metadata = {
  title: 'Reino360 Mensagens — Mensageiro Cristão',
  description:
    'Mensageiro cristão do Reino360: converse com irmãos e irmãs de todo o Brasil. Grátis, direto do site, sem loja de aplicativos.',
  manifest: '/manifest-mensagens.json',
  themeColor: '#121a45',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Mensagens',
  },
  icons: {
    icon: '/icon-mensagens-192.png',
    apple: '/icon-mensagens-192.png',
  },
};

export default function MensagensLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
