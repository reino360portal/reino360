import Link from 'next/link';
import { ARTIGOS } from '../../lib/artigos';

// Artigos do portal: textos de fé e vida cristã, completos nesta página.
export default function ArtigosPage() {
  return (
    <>
      <h1>Artigos</h1>
      <p className="lead">
        Textos de fé e vida cristã do portal Reino360, para ler, meditar e
        compartilhar com quem você ama.
      </p>
      {ARTIGOS.map((a) => (
        <article className="card" key={a.slug} id={a.slug}>
          <h2>{a.titulo}</h2>
          <p className="muted">{a.resumo}</p>
          <blockquote>
            <p>
              <em>&ldquo;{a.versiculo}&rdquo;</em>
            </p>
            <p className="muted">{a.referencia}</p>
          </blockquote>
          {a.paragrafos.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {a.livro && (
            <p>
              <Link className="btn" href="/livro">
                Conhecer o livro &ldquo;A Guerra Que o Mundo Não Viu&rdquo;
              </Link>
            </p>
          )}
        </article>
      ))}
    </>
  );
}
