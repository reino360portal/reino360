// Cursos e Capacitação: materiais de formação para a igreja.
// O primeiro material é o Projeto de Crescimento da Igreja, um plano de
// trabalho mês a mês — ambicioso, não uma promessa de resultado.
export default function CursosPage() {
  return (
    <>
      <h1>Cursos e Capacitação</h1>
      <p className="lead">
        Formação prática para pastores, líderes e membros crescerem no serviço
        ao Reino.
      </p>
      <div className="grid">
        <div className="card">
          <h3>Projeto de Crescimento da Igreja — de 50 a 300 membros em 6 meses</h3>
          <p>
            Um plano de trabalho mês a mês para a igreja crescer com
            organização: metas de membros, ações de acolhimento, discipulado e
            eventos — de 50 para 70, 105, 145, 195, 245 e 300 membros. É um
            plano ambicioso de trabalho, não uma promessa de resultado: o
            crescimento depende do esforço da igreja e da bênção de Deus.
          </p>
          <p className="muted">8 páginas — PDF gratuito</p>
          <a
            className="btn"
            href="/cursos/projeto-crescimento-igreja.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Abrir o material
          </a>
        </div>
      </div>

      <h2>Em breve</h2>
      <p>
        Novos cursos estão a caminho — estudos, capacitação de líderes,
        discipulado e escola dominical. As igrejas do portal também poderão
        cadastrar os seus próprios cursos aqui, direto no painel da igreja.
      </p>
      <p className="muted">
        É pastor ou líder e quer oferecer um curso no portal? Crie a página
        da sua igreja e fale com a gente pelo chat da comunidade.
      </p>
    </>
  );
}
