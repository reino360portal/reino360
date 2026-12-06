'use client';

import { useState } from 'react';
import { CATEGORIAS, PRODUTOS, type CategoriaProduto } from '../../lib/produtos';

function normalizar(texto: string) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

export default function Produtos() {
  const [categoria, setCategoria] = useState<CategoriaProduto>('Camisetas Evangélicas');
  const [busca, setBusca] = useState('');

  const termo = busca.trim();
  const buscando = termo.length > 0;

  const produtos = buscando
    ? PRODUTOS.filter((p) => normalizar(p.nome).includes(normalizar(termo)))
    : PRODUTOS.filter((p) => p.categoria === categoria);

  return (
    <>
      <h1>Produtos</h1>
      <p className="lead">
        Camisetas, moda evangélica, livros, Bíblias e artigos indicados pelo
        portal. A compra é feita no TikTok Shop, no link de cada produto.
      </p>
      <p className="muted">
        Para comprar, é só tocar em &ldquo;Aperte aqui para comprar&rdquo;.
      </p>

      <div className="product-search">
        <label htmlFor="busca-produtos">Buscar produto</label>
        <input
          id="busca-produtos"
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Ex.: Bíblia, óleo de unção, camiseta, bandeja..."
        />
      </div>

      <div className="tabs" role="tablist" aria-label="Categorias de produtos">
        {CATEGORIAS.map((c) => {
          const total = PRODUTOS.filter((p) => p.categoria === c).length;
          return (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={!buscando && categoria === c}
              className={!buscando && categoria === c ? 'active' : ''}
              onClick={() => {
                setCategoria(c);
                setBusca('');
              }}
            >
              {c}
              {total > 0 ? ` (${total})` : ''}
            </button>
          );
        })}
      </div>

      {buscando ? (
        <h2>
          {produtos.length}{' '}
          {produtos.length === 1 ? 'produto encontrado' : 'produtos encontrados'}{' '}
          para &ldquo;{termo}&rdquo;
        </h2>
      ) : (
        <h2>{categoria}</h2>
      )}

      {produtos.length === 0 ? (
        buscando ? (
          <p className="notice">
            Nenhum produto encontrado para &ldquo;{termo}&rdquo;. Tente outra
            palavra, como Bíblia, óleo, camiseta ou bandeja — ou toque numa
            categoria acima.
          </p>
        ) : (
          <p className="notice">Em breve: produtos desta categoria chegarão aqui.</p>
        )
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
