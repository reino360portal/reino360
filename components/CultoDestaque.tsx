'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// Destaque temporário na página inicial: Grande Culto da Família da
// Missão Mundial de Integração Cristã (domingo, 06/12/2026, às 19:30).
// O cartão some sozinho depois do culto (corte: 07/12/2026 04:00 UTC =
// meia-noite de Campo Grande na virada de domingo para segunda).
const CUTOFF = new Date('2026-12-07T04:00:00Z');

export default function CultoDestaque() {
  const [rotulo, setRotulo] = useState<string | null>(null);

  useEffect(() => {
    const agora = new Date();
    if (agora > CUTOFF) {
      setRotulo(null);
      return;
    }
    const dia = agora.getDate();
    const mes = agora.getMonth();
    // Dezembro = mês 11. Dia 5 = véspera; dia 6 = dia do culto.
    if (mes === 11 && dia === 5) setRotulo('AMANHÃ À NOITE');
    else if (mes === 11 && dia === 6) setRotulo('HOJE À NOITE');
    else setRotulo('DOMINGO À NOITE');
  }, []);

  if (!rotulo) return null;

  return (
    <section className="culto-destaque" aria-label="Grande Culto da Família">
      <span className="culto-badge">{rotulo}</span>
      <h2>Grande Culto da Família</h2>
      <p className="culto-quando">
        Domingo, 6 de dezembro, às 19:30 — participação especial do{' '}
        <strong>Pr. Edinho</strong>
      </p>
      <p>
        Uma noite de louvor, Palavra e comunhão para toda a família, na{' '}
        <strong>Missão Mundial de Integração Cristã</strong> — Rua Aliança,
        119, Vila Aliança, Santa Rosa/RS. Traga sua família e convide um
        vizinho!
      </p>
      <Link className="btn" href="/igrejas/missao-mundial-de-integracao-crista">
        Conhecer a igreja
      </Link>
    </section>
  );
}
