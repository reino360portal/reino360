// Estudos Bíblicos: materiais gratuitos do portal em PDF.
// Os arquivos ficam em public/estudos/ e abrem direto no navegador.
const ESTUDOS = [
  {
    title: 'Família — Josué 24.15',
    description:
      'Estudo bíblico sobre a família: a escolha de servir ao Senhor em casa, com leitura, reflexão e aplicação para o dia a dia. Base: "Eu e a minha casa serviremos ao Senhor" (Josué 24.15).',
    file: '/estudos/estudo-biblico-familia.pdf',
    pages: '6 páginas',
  },
  {
    title: 'Área Kids — Palavras Cruzadas e Perguntas e Respostas',
    description:
      'Atividades bíblicas para crianças de 4 a 12 anos: cruzadinhas e quiz com gabarito e certificado, para usar em casa, na escola dominical ou no culto infantil.',
    file: '/estudos/area-kids.pdf',
    pages: '8 páginas',
  },
];

export default function EstudosPage() {
  return (
    <>
      <h1>Estudos Bíblicos</h1>
      <p className="lead">
        Estudos gratuitos do portal para ler, estudar em família e usar na
        igreja. Toque para abrir o material em PDF.
      </p>
      <div className="grid">
        {ESTUDOS.map((e) => (
          <div className="card" key={e.title}>
            <h3>{e.title}</h3>
            <p>{e.description}</p>
            <p className="muted">{e.pages} — PDF gratuito</p>
            <a className="btn" href={e.file} target="_blank" rel="noreferrer">
              Abrir o estudo
            </a>
          </div>
        ))}
      </div>
      <p className="muted">
        Em breve: novos estudos das igrejas do portal — e alguns estudos
        especiais poderão ser pagos, como avisado na página inicial.
      </p>
    </>
  );
}
