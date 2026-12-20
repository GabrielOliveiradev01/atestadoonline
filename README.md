# Atestado Online

Sistema de emissão de atestado/laudo médico para médicos e radiologistas.

## Rotas

- `/compraratestado` — entrada autorizada do emissor (fluxo de pagamento + preenchimento + PDF)
- Qualquer outra rota (ex.: `/`) — tela de bloqueio "você não tem autorização" (estilo console)

> O domínio `amasaude.org` (raiz) exibe a tela de bloqueio; o emissor só é liberado em `/compraratestado`.

## Tipos de documento

1. **Atestado de Afastamento** — modelo oficial SMS-SP (unidade, atendimento, afastamento, CID, profissional).
2. **Laudo de Aptidão** — modelo com QR Code e código de validação (identificação do emitente, paciente e finalidade).

Ambos são salvos no Supabase e validados no mesmo validador (`VITE_VALIDACAO_URL`):

- Atestado → tabela `atestados`, protocolo `AT-AAAA-NNNNNNN`
- Laudo → tabela `laudos`, protocolo `LD-AAAA-NNNNNNN`

## Telas

1. **Pagamento** — escolha do plano e Pix
2. **Dados** — escolha do tipo de documento e formulário correspondente
3. **PDF** — visualização do documento, impressão e download

## Banco de dados (Supabase)

Usado pelo **Atestado de Afastamento** e pelo **Laudo de Aptidão**.

1. Crie um projeto em [supabase.com](https://supabase.com)
2. No SQL Editor, execute `supabase/schema.sql` (cria `atestados`, `pagamentos` e `laudos`)
   - Se já tiver o schema antigo, rode só `supabase/laudos.sql` para adicionar a tabela de laudos.
3. Copie `.env.example` para `.env` e preencha:

```bash
cp .env.example .env
```

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=sua_anon_key
```

As chaves ficam em **Project Settings → API**.

Ao clicar em **Gerar PDF**, o documento é salvo na tabela correspondente
(`atestados` ou `laudos`) e o QR Code aponta para o validador.

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço indicado no terminal e acesse `http://localhost:5173/compraratestado`.

