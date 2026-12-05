'use client';

import { useState } from 'react';
import { LIVRO, LIVRO_PIX, LIVRO_PEDIDO_EMAIL } from '../../lib/livro';

// Venda do livro do pastor Waldir Lenz no portal. Preço R$ 39,90,
// definido por Waldir em 2026-12-05. O comprador preenche o endereço,
// paga via Pix (QR Code + copia e cola, chave do portal) e envia o
// pedido com o comprovante por e-mail; o Waldir envia o livro ele mesmo
// após a confirmação do pagamento.
function PixLivro() {
  const [copiado, setCopiado] = useState(false);
  const [falhou, setFalhou] = useState(false);

  async function copiar() {
    // Mesmo padrão robusto da página de cadastro da igreja: tenta a área
    // de transferência moderna; no celular ela pode ser bloqueada, então
    // usa o método antigo (textarea + execCommand) e, se nada funcionar,
    // avisa para copiar o código à mão.
    try {
      await navigator.clipboard.writeText(LIVRO_PIX.copiaECola);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 3000);
      return;
    } catch {
      // continua para o método alternativo
    }
    try {
      const area = document.createElement('textarea');
      area.value = LIVRO_PIX.copiaECola;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.focus();
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 3000);
    } catch {
      setFalhou(true);
    }
  }

  return (
    <div className="pix-box">
      <h3>Pagamento via Pix — {LIVRO.titulo} ({LIVRO_PIX.valor})</h3>
      <p>Escaneie o QR Code com o aplicativo do seu banco ou copie o código abaixo:</p>
      <img src={LIVRO_PIX.qr} alt="QR Code Pix do livro" width={220} height={220} />
      <p>
        <button className="btn" type="button" onClick={copiar}>
          {copiado ? 'Código copiado!' : 'Copiar código Pix'}
        </button>
      </p>
      {falhou && <p className="error">Não consegui copiar automaticamente. Aperte e segure o código abaixo, toque em &ldquo;Selecionar tudo&rdquo; e depois em &ldquo;Copiar&rdquo;.</p>}
      <p className="pix-codigo" onClick={(e) => {
        const range = document.createRange();
        range.selectNodeContents(e.currentTarget);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }}>{LIVRO_PIX.copiaECola}</p>
    </div>
  );
}

interface Pedido {
  nome: string;
  contato: string;
  cep: string;
  rua: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
}

const PEDIDO_VAZIO: Pedido = {
  nome: '',
  contato: '',
  cep: '',
  rua: '',
  numero: '',
  complemento: '',
  bairro: '',
  cidade: '',
  uf: '',
};

export default function LivroPage() {
  const [etapa, setEtapa] = useState<'info' | 'form' | 'pix'>('info');
  const [pedido, setPedido] = useState<Pedido>(PEDIDO_VAZIO);
  const [erro, setErro] = useState('');

  function campo(chave: keyof Pedido) {
    return {
      value: pedido[chave],
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setPedido({ ...pedido, [chave]: e.target.value }),
    };
  }

  function enviarFormulario(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    const obrigatorios: (keyof Pedido)[] = ['nome', 'contato', 'cep', 'rua', 'numero', 'bairro', 'cidade', 'uf'];
    if (obrigatorios.some((c) => !pedido[c].trim())) {
      setErro('Preencha todos os campos obrigatórios do endereço.');
      return;
    }
    setEtapa('pix');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function montarEmail() {
    const assunto = 'Pedido do livro — A Guerra Que o Mundo Não Viu';
    const linhas = [
      'Olá! Quero comprar o livro "A Guerra Que o Mundo Não Viu", de W. Lenz.',
      '',
      `Nome: ${pedido.nome}`,
      `WhatsApp ou e-mail: ${pedido.contato}`,
      '',
      'Endereço de entrega:',
      `CEP: ${pedido.cep}`,
      `Rua: ${pedido.rua}, nº ${pedido.numero}`,
      `Complemento: ${pedido.complemento || '-'}`,
      `Bairro: ${pedido.bairro}`,
      `Cidade: ${pedido.cidade} - ${pedido.uf}`,
      '',
      `Valor pago via Pix: ${LIVRO_PIX.valor}`,
      'Comprovante do Pix: anexar',
    ];
    return `mailto:${LIVRO_PEDIDO_EMAIL}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(linhas.join('\n'))}`;
  }

  return (
    <>
      <div className="livro-detalhe">
        <img className="livro-capa" src={LIVRO.capa} alt={`Capa do livro ${LIVRO.titulo}`} width={320} height={479} />
        <div>
          <h1>{LIVRO.titulo}</h1>
          <p className="lead">de {LIVRO.autor}</p>
          <p><em>{LIVRO.slogan}</em></p>
          <p>{LIVRO.sinopse}</p>
          <ul>
            <li><strong>Editora:</strong> {LIVRO.editora}</li>
            <li><strong>Páginas:</strong> {LIVRO.paginas}</li>
            <li><strong>Edição:</strong> {LIVRO.edicao}</li>
            <li><strong>ISBN-13:</strong> {LIVRO.isbn13}</li>
            <li><strong>ISBN-10:</strong> {LIVRO.isbn10}</li>
          </ul>
          <p className="price">{LIVRO.preco}</p>
        </div>
      </div>

      <h2>Como comprar</h2>
      <ol>
        <li>Preencha o formulário com o seu nome e o endereço de entrega.</li>
        <li>Pague {LIVRO_PIX.valor} via Pix pelo QR Code ou pelo código copia e cola.</li>
        <li>
          Toque em &ldquo;Enviar pedido&rdquo; para abrir o e-mail com todos os
          dados do pedido e anexe o comprovante do Pix. O livro é enviado
          após a confirmação do pagamento.
        </li>
      </ol>

      {etapa === 'info' && (
        <p>
          <button className="btn" type="button" onClick={() => setEtapa('form')}>
            Comprar o livro
          </button>
        </p>
      )}

      {etapa === 'form' && (
        <form onSubmit={enviarFormulario}>
          <h2>Seus dados e endereço de entrega</h2>
          <label>Nome completo<input {...campo('nome')} required /></label>
          <label>WhatsApp ou e-mail<input {...campo('contato')} required /></label>
          <label>CEP<input {...campo('cep')} required /></label>
          <label>Endereço / rua<input {...campo('rua')} required /></label>
          <label>Número<input {...campo('numero')} required /></label>
          <label>Complemento<input {...campo('complemento')} /></label>
          <label>Bairro<input {...campo('bairro')} required /></label>
          <label>Cidade<input {...campo('cidade')} required /></label>
          <label>UF<input {...campo('uf')} maxLength={2} required /></label>
          {erro && <p className="error">{erro}</p>}
          <button className="btn" type="submit">Continuar para o pagamento</button>{' '}
          <button className="btn secondary" type="button" onClick={() => setEtapa('info')}>
            Voltar
          </button>
        </form>
      )}

      {etapa === 'pix' && (
        <>
          <h2>Seu pedido</h2>
          <ul>
            <li><strong>Livro:</strong> {LIVRO.titulo} — {LIVRO.autor}</li>
            <li><strong>Nome:</strong> {pedido.nome}</li>
            <li><strong>Contato:</strong> {pedido.contato}</li>
            <li>
              <strong>Entrega:</strong> {pedido.rua}, nº {pedido.numero}
              {pedido.complemento ? `, ${pedido.complemento}` : ''} — {pedido.bairro}, {pedido.cidade} - {pedido.uf}, CEP {pedido.cep}
            </li>
            <li><strong>Valor:</strong> {LIVRO_PIX.valor}</li>
          </ul>
          <PixLivro />
          <p>
            <a className="btn" href={montarEmail()}>
              Enviar pedido
            </a>{' '}
            <button className="btn secondary" type="button" onClick={() => setEtapa('form')}>
              Corrigir endereço
            </button>
          </p>
          <p className="muted">
            O botão acima abre o e-mail com o pedido já preenchido. Não se
            esqueça de anexar o comprovante do Pix antes de enviar para{' '}
            {LIVRO_PEDIDO_EMAIL}. O livro é enviado após a confirmação do pagamento.
          </p>
        </>
      )}
    </>
  );
}
