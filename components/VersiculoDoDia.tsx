'use client';

import { getVersiculoDoDia, getVersiculoDoDiaEn } from '../lib/versiculo-do-dia';
import { useLang } from '../lib/i18n';

// Versículo do dia, calculado no navegador a partir da data do visitante:
// todos veem o mesmo versículo no mesmo dia e ele muda automaticamente
// a cada dia. É um componente de cliente para não ficar congelado na
// data da geração estática da página.
export default function VersiculoDoDia() {
  const { lang, t } = useLang();
  const hoje = new Date();
  // Divisão por idioma (2026-12-18): no modo EN, o mesmo versículo do
  // dia aparece em inglês; em PT, exatamente como sempre foi.
  const versiculo = lang === 'en' ? getVersiculoDoDiaEn(hoje) : getVersiculoDoDia(hoje);
  const dataFormatada = hoje.toLocaleDateString(lang === 'en' ? 'en-US' : 'pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className="verse-day" aria-label="Versículo do dia">
      <h2>{t('versiculo.titulo')}</h2>
      <p className="verse-date">{dataFormatada}</p>
      <span className="verse-word">{versiculo.palavra}</span>
      <blockquote>&ldquo;{versiculo.texto}&rdquo;</blockquote>
      <cite>{versiculo.referencia}</cite>
    </section>
  );
}
