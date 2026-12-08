# Integração Asaas — pagamento automático das assinaturas

Status: **código pronto e build passando, ainda NÃO publicado** (sem commit/push).
O fluxo atual de Pix manual continua intacto como reserva; o pagamento
automático só aparece para a igreja quando o servidor estiver configurado.

## O que foi criado

| Arquivo | O que faz |
| --- | --- |
| `lib/asaas.ts` | Cliente server-side mínimo da API v3 do Asaas: criar cliente (`POST /v3/customers`), criar assinatura mensal Pix (`POST /v3/subscriptions`, cycle `MONTHLY`, valor por plano, `nextDueDate` = hoje, `externalReference` = slug da igreja), consultar assinatura, listar cobranças da assinatura, consultar cobrança (`GET /v3/payments/{id}`) e buscar o Pix da cobrança (`GET /v3/payments/{id}/pixQrCode`). Lê a chave só de `ASAAS_API_KEY`; sem ela, lança erro claro. |
| `lib/supabase-server.ts` | Cliente Supabase só de servidor: usa `SUPABASE_SERVICE_ROLE_KEY` quando configurada (necessário porque o webhook roda sem usuário logado e o RLS de `churches` só deixa o dono atualizar); sem ela, cai para o cliente público existente. |
| `app/api/asaas/status/route.ts` | `GET` que responde `{ disponivel }` conforme `ASAAS_API_KEY` estar configurada. A página de cadastro usa para mostrar/esconder a opção automática sem expor a chave. |
| `app/api/asaas/assinatura/route.ts` | `POST { nome, email, cpfCnpj?, plano, slug }`: cria o cliente e a assinatura no Asaas e devolve o Pix (QR Code base64 + copia e cola) da primeira cobrança. |
| `app/api/asaas/webhook/route.ts` | `POST` que recebe os eventos do Asaas. Valida o token do webhook (`ASAAS_WEBHOOK_TOKEN` × cabeçalho `asaas-access-token`). Nos eventos `PAYMENT_RECEIVED` e `PAYMENT_CONFIRMED`, localiza a igreja pelo `externalReference` (= slug; se a cobrança não trouxer, busca na assinatura) e atualiza `churches`: `plan_status = 'ativa'` e `plan` conforme o valor da assinatura (R$ 29,99 → `pro`; R$ 59,99 → `master`). Eventos desconhecidos respondem 200 sem ação; falha no banco responde 500 para o Asaas tentar de novo. |
| `app/cadastrar-igreja/page.tsx` | Novo componente `PagamentoAutomaticoAsaas`, exibido na tela "Página criada" **somente** quando `/api/asaas/status` indica disponibilidade: botão "Gerar Pix da assinatura" → mostra o QR Code e o copia e cola gerados pelo Asaas. O `PixPagamento` manual não foi alterado. |
| `.env.example` | Documentadas as variáveis `ASAAS_API_KEY` e `ASAAS_WEBHOOK_TOKEN`. |

## Variáveis de ambiente a configurar na Vercel

Sem commit de valores — configurar em Vercel → Project → Settings →
Environment Variables (Production):

1. **`ASAAS_API_KEY`** — a chave de API de produção do Asaas (a mesma já
   verificada pela Diana; fica no painel do Asaas em Minha Conta →
   Integrações → Chaves de API). Server-side apenas.
2. **`ASAAS_WEBHOOK_TOKEN`** — um token criado por nós (senha forte
   qualquer); o **mesmo valor** precisa ser cadastrado no webhook do
   painel do Asaas (passo abaixo).
3. **`SUPABASE_SERVICE_ROLE_KEY`** — já prevista no `.env.example`.
   Necessária para o webhook conseguir atualizar `churches` sem usuário
   logado (o RLS bloqueia a chave pública para update de outra igreja).
   Fica em Supabase → Project Settings → API → `service_role`.

Depois de salvar as variáveis, fazer um novo deploy (ou redeploy) para
elas entrarem em vigor.

## O que falta fazer no painel do Asaas

1. Entrar em **Minha Conta → Integrações → Webhooks** (ou Configurações →
   Webhooks, conforme a versão do painel) e **cadastrar um novo webhook**:
   - **URL:** `https://www.reino360.com.br/api/asaas/webhook`
   - **Eventos:** pelo menos `PAYMENT_CONFIRMED` e `PAYMENT_RECEIVED`
     (pode marcar os demais eventos de pagamento; a rota ignora o resto).
   - **Token de acesso/autenticação:** colar exatamente o mesmo valor
     configurado em `ASAAS_WEBHOOK_TOKEN` na Vercel.
   - Deixar o webhook **ativo**.
2. Conferir a aba **Contas Bancárias** (para onde o dinheiro das
   assinaturas é transferido) — pendência já conhecida do cadastro.

## Para ir ao ar (checklist)

- [ ] Configurar as 3 variáveis na Vercel (acima).
- [ ] Cadastrar o webhook no painel do Asaas (acima).
- [ ] Revisar este código, commitar e dar push (deploy automático da Vercel).
- [ ] Teste real com uma igreja de teste: cadastrar → gerar o Pix
      automático → pagar → confirmar que `plan_status` virou `ativa`
      sozinho (e que o evento aparece como entregue no painel do Asaas).
- [ ] **Ponto de atenção:** o cadastro atual da igreja não coleta
      CPF/CNPJ do pagador. A rota aceita `cpfCnpj` opcional, mas a página
      ainda não pede. Se o Asaas recusar a cobrança Pix sem CPF/CNPJ do
      cliente, será preciso adicionar esse campo ao formulário de
      cadastro da igreja.

## Como fica o fluxo depois de ativo

1. Igreja cria a página (status `pendente`) — como hoje.
2. Na tela "Página criada", aparece a caixa de pagamento automático;
   ela gera o Pix e paga pelo banco.
3. O Asaas confirma e chama o webhook → plano vira `ativa` sozinho.
4. Nos meses seguintes, o Asaas gera a cobrança de cada mês; se um
   pagamento não cair, nada muda no portal (nenhuma automação de
   cancelamento foi criada nesta etapa).
5. Se a integração estiver desligada (sem `ASAAS_API_KEY`), a caixa
   automática some e vale o Pix manual de sempre.
