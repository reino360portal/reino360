import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade — Reino360',
  description: 'Como o portal Reino360 coleta, usa e protege os seus dados, conforme a Lei Geral de Proteção de Dados (LGPD).',
};

// Política de Privacidade do portal Reino360 (LGPD — Lei nº 13.709/2018).
export default function PrivacidadePage() {
  return (
    <>
      <h1>Política de Privacidade</h1>
      <p className="lead">
        A sua privacidade importa para nós. Esta página explica, de forma simples,
        quais dados o portal Reino360 coleta, para que eles servem e quais são os
        seus direitos, conforme a Lei Geral de Proteção de Dados (LGPD).
      </p>

      <article className="card">
        <h2>1. Quais dados coletamos</h2>
        <p>
          <strong>Cadastro da igreja:</strong> nome da igreja, cidade, endereço,
          e-mail e telefone de contato, informados no cadastro da página da igreja.
        </p>
        <p>
          <strong>Membros e visitantes:</strong> nome e contato (telefone/WhatsApp)
          das pessoas que a própria igreja cadastra no painel dela.
        </p>
        <p>
          <strong>Pedidos de oração e aconselhamento:</strong> nome, contato,
          assunto e a mensagem que você escreve nos formulários. Esses pedidos são
          confidenciais e só a igreja escolhida tem acesso a eles.
        </p>
        <p>
          <strong>Chat da comunidade:</strong> o nome que você informa e as
          mensagens que envia no chat público do portal.
        </p>
        <p>
          <strong>Notificações:</strong> se você ativar o recebimento do versículo
          do dia, guardamos a inscrição do seu aparelho para enviar a notificação
          diária. Você pode cancelar quando quiser, nas configurações do navegador
          ou do aparelho.
        </p>
        <p>
          <strong>Dados de acesso:</strong> registros técnicos básicos (como o
          contador de visitas do portal), necessários para o funcionamento e a
          segurança do serviço.
        </p>

        <h2>2. Para que usamos os dados</h2>
        <p>
          Usamos os dados somente para operar o portal: exibir a página da igreja,
          entregar avisos e o versículo do dia, responder aos pedidos de oração e
          aconselhamento, manter o chat funcionando e proteger o serviço contra
          abusos. <strong>Não vendemos os seus dados.</strong>
        </p>

        <h2>3. Com quem os dados são compartilhados</h2>
        <p>
          O portal funciona sobre serviços de infraestrutura que processam os dados
          por nossa conta (hospedagem e banco de dados). Vídeos e transmissões são
          exibidos a partir de plataformas externas (como o YouTube), e os produtos
          da loja levam a lojas parceiras (como o TikTok Shop); ao acessar esses
          serviços, valem também as políticas de privacidade deles.
        </p>

        <h2>4. Seus direitos</h2>
        <p>
          Pela LGPD, você pode pedir a confirmação, o acesso, a correção e a
          exclusão dos seus dados pessoais, além de revogar consentimentos. Para
          exercer esses direitos, escreva para{' '}
          <strong>reino360oficial@gmail.com</strong> informando o seu nome e o
          pedido — responderemos no menor prazo possível.
        </p>

        <h2>5. Segurança</h2>
        <p>
          Cada igreja acessa o próprio painel com um código de acesso exclusivo, e
          as conexões com o portal são criptografadas. Mesmo assim, nenhum sistema
          é 100% imune a riscos, e trabalhamos continuamente para proteger as
          informações.
        </p>

        <h2>6. Armazenamento no seu aparelho</h2>
        <p>
          O portal guarda pequenas informações no seu navegador apenas para
          funcionar melhor (por exemplo, lembrar que o aplicativo foi instalado e
          contar a sua visita uma única vez por sessão). Não usamos cookies de
          publicidade de terceiros.
        </p>

        <h2>7. Alterações desta política</h2>
        <p>
          Esta política pode ser atualizada de tempos em tempos; a versão vigente é
          sempre a publicada nesta página. Última atualização: 7 de dezembro de
          2026.
        </p>
      </article>
    </>
  );
}
