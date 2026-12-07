import { LOJAS_PARCEIRAS } from '../lib/parceiros';

// Faixa fina de lojas parceiras (Casa e Utilidades) na página inicial,
// logo abaixo das Últimas Notícias (pedido do Waldir em 2026-12-07:
// banner na página inicial sem mexer na configuração atual dela —
// uma faixa compacta que não desloca nem altera os outros blocos).
export default function FaixaParceiros() {
  if (LOJAS_PARCEIRAS.length === 0) return null;
  const loja = LOJAS_PARCEIRAS[0];
  return (
    <section
      className="faixa-parceira"
      aria-label="Casa e Utilidades — lojas parceiras"
    >
      <span className="faixa-parceira-icone" aria-hidden="true">
        🏠
      </span>
      <p className="faixa-parceira-texto">
        <strong>Casa e Utilidades</strong> — panelas e utilidades da{' '}
        {loja.nome} pra sua casa
      </p>
      <a
        className="btn faixa-parceira-btn"
        href={loja.link}
        target="_blank"
        rel="noopener noreferrer sponsored"
      >
        {loja.rotuloBotao}
      </a>
    </section>
  );
}
