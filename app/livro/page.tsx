'use client';

import { useState } from 'react';
import { LIVRO, LIVRO_PIX, LIVRO_PEDIDO_EMAIL } from '../../lib/livro';
import { useLang } from '../../lib/i18n';

// Venda do livro do pastor Waldir Lenz no portal. Preço R$ 39,90,
// definido por Waldir em 2026-12-05. O comprador preenche o endereço,
// paga via Pix (QR Code + copia e cola, chave do portal) e envia o
// pedido com o comprovante por e-mail; o Waldir envia o livro ele mesmo
// após a confirmação do pagamento.
function PixLivro() {
  const { t } = useLang();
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
      <h3>{t('pix.pagamento')} — {LIVRO.titulo} ({LIVRO_PIX.valor})</h3>
      <p>{t('pix.escanear')}</p>
      <img src={LIVRO_PIX.qr} alt="QR Code Pix do livro" width={220} height={220} />
      <p>
        <button className="btn" type="button" onClick={copiar}>
          {copiado ? t('pix.copiado') : t('pix.copiar')}
        </button>
      </p>
      {falhou && <p className="error">{t('pix.falhou')}</p>}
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
  const { lang, t } = useLang();
  const en = lang === 'en';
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
      setErro(t('livro.erroObrigatorios'));
      return;
    }
    setEtapa('pix');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function montarEmail() {
    const assunto = t('livro.emailAssunto');
    const linhas = [
      t('livro.emailOla'),
      '',
      `${t('livro.nomeLabel')} ${pedido.nome}`,
      `${t('livro.contato')}: ${pedido.contato}`,
      '',
      t('livro.emailEndereco'),
      `${t('livro.cep')}: ${pedido.cep}`,
      `${t('livro.emailRua')}: ${pedido.rua}, nº ${pedido.numero}`,
      `${t('livro.complemento')}: ${pedido.complemento || '-'}`,
      `${t('livro.bairro')}: ${pedido.bairro}`,
      `${t('livro.cidade')}: ${pedido.cidade} - ${pedido.uf}`,
      '',
      `${t('livro.emailValor')} ${LIVRO_PIX.valor}`,
      t('livro.emailComprovante'),
    ];
    return `mailto:${LIVRO_PEDIDO_EMAIL}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(linhas.join('\n'))}`;
  }

  return (
    <>
      <div className="livro-detalhe">
        <img className="livro-capa" src={LIVRO.capa} alt={`Capa do livro ${LIVRO.titulo}`} width={320} height={479} />
        <div>
          <h1>{LIVRO.titulo}</h1>
          <p className="lead">{t('livro.autorPrefixo')} {LIVRO.autor}</p>
          <p><em>{en ? LIVRO.slogan_en : LIVRO.slogan}</em></p>
          <p>{en ? LIVRO.sinopse_en : LIVRO.sinopse}</p>
          <ul>
            <li><strong>{t('livro.editora')}</strong> {LIVRO.editora}</li>
            <li><strong>{t('livro.paginas')}</strong> {LIVRO.paginas}</li>
            <li><strong>{t('livro.edicao')}</strong> {en ? LIVRO.edicao_en : LIVRO.edicao}</li>
            <li><strong>ISBN-13:</strong> {LIVRO.isbn13}</li>
            <li><strong>ISBN-10:</strong> {LIVRO.isbn10}</li>
          </ul>
          <p className="price">{LIVRO.preco}</p>
        </div>
      </div>

      <h2>{t('livro.comoComprar')}</h2>
      <ol>
        <li>{t('livro.passo1')}</li>
        <li>{t('livro.passo2').replace('{valor}', LIVRO_PIX.valor)}</li>
        <li>{t('livro.passo3')}</li>
      </ol>

      {etapa === 'info' && (
        <p>
          <button className="btn" type="button" onClick={() => setEtapa('form')}>
            {t('livro.comprarBotao')}
          </button>
        </p>
      )}

      {etapa === 'form' && (
        <form onSubmit={enviarFormulario}>
          <h2>{t('livro.formTitulo')}</h2>
          <label>{t('livro.nome')}<input {...campo('nome')} required /></label>
          <label>{t('livro.contato')}<input {...campo('contato')} required /></label>
          <label>{t('livro.cep')}<input {...campo('cep')} required /></label>
          <label>{t('livro.rua')}<input {...campo('rua')} required /></label>
          <label>{t('livro.numero')}<input {...campo('numero')} required /></label>
          <label>{t('livro.complemento')}<input {...campo('complemento')} /></label>
          <label>{t('livro.bairro')}<input {...campo('bairro')} required /></label>
          <label>{t('livro.cidade')}<input {...campo('cidade')} required /></label>
          <label>{t('livro.uf')}<input {...campo('uf')} maxLength={2} required /></label>
          {erro && <p className="error">{erro}</p>}
          <button className="btn" type="submit">{t('livro.continuar')}</button>{' '}
          <button className="btn secondary" type="button" onClick={() => setEtapa('info')}>
            {t('livro.voltar')}
          </button>
        </form>
      )}

      {etapa === 'pix' && (
        <>
          <h2>{t('livro.pedidoTitulo')}</h2>
          <ul>
            <li><strong>{t('livro.livroLabel')}</strong> {LIVRO.titulo} — {LIVRO.autor}</li>
            <li><strong>{t('livro.nomeLabel')}</strong> {pedido.nome}</li>
            <li><strong>{t('livro.contatoLabel')}</strong> {pedido.contato}</li>
            <li>
              <strong>{t('livro.entregaLabel')}</strong> {pedido.rua}, nº {pedido.numero}
              {pedido.complemento ? `, ${pedido.complemento}` : ''} — {pedido.bairro}, {pedido.cidade} - {pedido.uf}, {t('livro.cep')} {pedido.cep}
            </li>
            <li><strong>{t('livro.valorLabel')}</strong> {LIVRO_PIX.valor}</li>
          </ul>
          <PixLivro />
          <p>
            <a className="btn" href={montarEmail()}>
              {t('livro.enviarPedido')}
            </a>{' '}
            <button className="btn secondary" type="button" onClick={() => setEtapa('form')}>
              {t('livro.corrigir')}
            </button>
          </p>
          <p className="muted">
            {t('livro.notaEmailA')}{' '}
            {LIVRO_PEDIDO_EMAIL}{t('livro.notaEmailB')}
          </p>
        </>
      )}
    </>
  );
}
