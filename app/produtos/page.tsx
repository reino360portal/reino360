'use client';

import { useState } from 'react';
import { CATEGORIAS, PRODUTOS, type CategoriaProduto } from '../../lib/produtos';

export default function Produtos() {
  const [categoria, setCategoria] = useState<CategoriaProduto>('Camisetas Evangélicas');
  const produtos = PRODUTOS.filter((p) => p.categoria === categoria);

  return (
    <>
      <h1>Produtos</h1>
      <p className="lead">
        Camisetas, moda evangélica, livros, Bíblias e artigos indicados pelo
        portal. A compra é feita no TikTok Shop, no link de cada produto.
      </p>
      <p className="muted">
        Os preços de alguns produtos já aparecem aqui no site. Os demais
        mostram o preço no TikTok ao abrir o produto — é só tocar em
        &ldquo;Aperte aqui para comprar&rdquo;.
      </p>

      <div className="tabs" role="tablist" aria-label="Categorias de produtos">
        {CATEGORIAS.map((c) => {
          const total = PRODUTOS.filter((p) => p.categoria === c).length;
          return (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={categoria === c}
              className={categoria === c ? 'active' : ''}
              onClick={() => setCategoria(c)}
            >
              {c}
              {total > 0 ? ` (${total})` : ''}
            </button>
          );
        })}
      </div>

      <h2>{categoria}</h2>
      {produtos.length === 0 ? (
        <p className="notice">Em breve: produtos desta categoria chegarão aqui.</p>
      ) : (
        <div className="products-grid">
          {produtos.map((p) => (
            <article className="product-card" key={p.id}>
              <img src={p.imagem} alt={p.nome} loading="lazy" />
              <h3>{p.nome}</h3>
              {p.preco ? (
                <p className="product-price">
                  {p.precoAntigo ? (
                    <>
                      <span className="product-price-old">
                        de {p.precoAntigo} por{' '}
                      </span>
                      <strong>{p.preco}</strong>
                    </>
                  ) : (
                    <strong>{p.preco}</strong>
                  )}
                </p>
              ) : null}
              <a
                className="btn"
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                APERTE AQUI PARA COMPRAR
              </a>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
