# Visita

Orçamento, aprovação e agenda para prestador pequeno (ar-condicionado, elétrica, manutenção). Técnico no painel. Cliente no link. Sem app para o cliente.

**No ar:** https://visita-tecnico.vercel.app · **Tutorial em PDF:** [`public/tutorial-visita.pdf`](public/tutorial-visita.pdf)

## Os dois lados

- `/painel` — o técnico:
  - cadastra serviços e monta o orçamento em 3 etapas;
  - manda o link pelo WhatsApp;
  - acompanha a agenda (Hoje, Próximos, Todos);
  - marca como feito e pago;
  - tira fotos de antes e depois;
  - gera PDF e recibo;
  - vê o relatório do mês.
- `/o/[token]` — o cliente:
  - vê os itens, o total e as fotos;
  - aprova ou recusa;
  - depois de aprovar, paga pelo PIX copia e cola ou pelo QR Code.

## O que já tem

- PIX copia e cola com QR Code, gerado no próprio site (`lib/pix.js`, com testes).
- Lembrete pelo WhatsApp com texto conforme a situação do orçamento (`lib/lembrete.js`).
- PDF do orçamento e recibo com logo, várias páginas e as linhas do serviço (`lib/papers.js`).
- Até 8 fotos por orçamento, reduzidas no celular antes de subir.
- Cadastro pela função `criar-conta`, com campo isca e limite por IP e por e-mail.
- Cabeçalhos de segurança (CSP, HSTS, `frame-ancestors`) em `next.config.mjs`. O link do cliente não é indexado pelo Google.
- Prévia bonita do link no WhatsApp (título e ícone), falando com o cliente e sem mostrar valores.

## Modo ensaio

Sem as chaves do Supabase o site entra em modo ensaio: os dados do técnico ficam no navegador e o orçamento vai dentro do link. O cliente abre em outro celular e aprova. A aprovação do ensaio não volta sozinha para o painel. Com Supabase, volta.

## Subir

1. Criar projeto no [Supabase](https://supabase.com). Authentication > Email ligado.
2. Projeto novo: colar `supabase/schema.sql` no SQL Editor e rodar uma vez (já é o banco completo). Projeto que já existe: rodar só os arquivos de `supabase/migrations/` que faltarem.
3. Publicar as funções `supabase/functions/criar-conta` e `supabase/functions/fotos-cliente`.
4. Na Vercel, importar este repositório.
5. Variáveis:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
# Opcional: domínio próprio, usado na prévia do link (padrão: https://visita-tecnico.vercel.app)
NEXT_PUBLIC_SITE_URL=
```

6. Deploy.

Se trocar de projeto do Supabase, atualize o endereço em `next.config.mjs` (CSP), senão o navegador bloqueia as chamadas.

## Rodar e testar

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # testes do PIX (node:test)
npm run build
```

O GitHub Actions (`.github/workflows/ci.yml`) roda os testes e o build em todo pull request.

## Preço

Preço sugerido, quando tiver 10 técnicos usando: R$ 49/mês. Sem comissão sobre o serviço.
