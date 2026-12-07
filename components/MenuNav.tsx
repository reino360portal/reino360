'use client';

import { usePathname } from 'next/navigation';
import MenuBlocos from './MenuBlocos';

// No cabeçalho, a grade de blocos aparece em todas as páginas
// EXCETO na inicial — lá ela fica logo abaixo da capa (app/page.tsx),
// para quem abre o portal ver a capa na hora (pedido do Waldir).
export default function MenuNav() {
  const pathname = usePathname();
  if (pathname === '/') return null;
  return <MenuBlocos />;
}
