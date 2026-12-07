import Link from 'next/link';

// Grade de blocos do menu principal (ícone em cima, nome embaixo).
// Na página inicial ela aparece LOGO ABAIXO DA CAPA (pedido do
// Waldir em 2026-12-06: abrir o portal e ver a capa na hora); nas
// demais páginas, aparece no topo, dentro do cabeçalho (MenuNav).
export default function MenuBlocos() {
  return (
    <div className="menu-blocos-wrap">
      <nav className="menu-blocos">
        <Link href="/"><span className="nav-ico">🏠</span><span>Início</span></Link>
        <Link href="/igrejas"><span className="nav-ico">⛪</span><span>Igrejas</span></Link>
        <Link href="/tv"><span className="nav-ico">📺</span><span>TV</span></Link>
        <Link href="/radio"><span className="nav-ico">📻</span><span>Rádio</span></Link>
        <Link href="/podcast"><span className="nav-ico">🎙️</span><span>Podcast</span></Link>
        <Link href="/estudos"><span className="nav-ico">📖</span><span>Estudos</span></Link>
        <Link href="/noticias"><span className="nav-ico">📰</span><span>Notícias</span></Link>
        <Link href="/artigos"><span className="nav-ico">✍️</span><span>Artigos</span></Link>
        <Link href="/produtos"><span className="nav-ico">🛍️</span><span>Produtos</span></Link>
        <Link href="/livro"><span className="nav-ico">📚</span><span>Livro</span></Link>
        <Link href="/anuncios"><span className="nav-ico">📣</span><span>Anúncios</span></Link>
        <Link href="/aconselhamento"><span className="nav-ico">🤲</span><span>Aconselhamento</span></Link>
        <Link href="/chat"><span className="nav-ico">💬</span><span>Chat da comunidade</span></Link>
        <Link className="nav-cta" href="/cadastrar-igreja"><span className="nav-ico">✨</span><span>Criar página da igreja</span></Link>
        <Link className="nav-painel" href="/painel"><span className="nav-ico">🔑</span><span>Painel da igreja</span></Link>
        <Link className="nav-entrar" href="/entrar"><span className="nav-ico">👤</span><span>Entrar</span></Link>
      </nav>
    </div>
  );
}
