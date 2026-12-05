'use client';

import { getVersiculoDoDia } from '../lib/versiculo-do-dia';

// Versículo do dia, calculado no navegador a partir da data do visitante:
// todos veem o mesmo versículo no mesmo dia e ele muda automaticamente
// a cada dia. É um componente de cliente para não ficar congelado na
// data da geração estática da página.
export default function VersiculoDoDia() {
  const hoje = new Date();
  const versiculo = getVersiculoDoDia(hoje);
  const dataFormatada = hoje.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className="verse-day" aria-label="Versículo do dia">
      <h2>Versículo do Dia</h2>
      <p className="verse-date">{dataFormatada}</p>
      <span className="verse-word">{versiculo.palavra}</span>
      <blockquote>&ldquo;{versiculo.texto}&rdquo;</blockquote>
      <cite>{versiculo.referencia}</cite>
    </section>
  );
}
