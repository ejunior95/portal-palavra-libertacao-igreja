# Back

NestJS 12, em módulos ES, com Vitest. As regras gerais estão no
[`AGENTS.md` da raiz](../AGENTS.md).

- Imports relativos terminam em `.js`, mesmo apontando para um `.ts`.
- A porta vem da variável `PORT`, que o Railway define. Na máquina, é a 3001.
- `GET /health` precisa continuar respondendo 200: é por ela que o Railway sabe que
  a versão nova pode entrar no ar.
- Teste de unidade fica ao lado do código (`*.spec.ts`). Teste pela rota fica em
  `test/` e roda com `npm run test:e2e -w back`.
- O `@cepl/core` não passa pelo build: o Node lê o TypeScript dele direto, também em
  produção. Por isso o `Dockerfile` copia `packages/core` para a imagem final.
- No `Dockerfile`, `prod` precisa ser o último estágio, porque é o que o Railway
  constrói. Não use `--mount=type=cache`: lá ele exige um formato próprio.
- O `--no-shell` do `start:dev` é necessário no Docker. Sem ele, o Nest depende do
  comando `ps`, que a imagem não tem, e não reinicia ao salvar.

## IA

O DeepSeek entra pelo `@nestjs/ai`, configurado em `src/ai/`. O que o site pede fica em
`src/insights/`.

- A chave é a `DEEPSEEK_API_KEY`, lida de `back/.env` ou das variáveis do Railway. Sem
  ela o back sobe do mesmo jeito, e só as rotas de IA respondem 503.
- As rotas não têm campo livre: só aceitam passagem ou canção que existe. Isso protege
  os créditos e impede que alguém use o modelo para outra coisa.
- Toda resposta passa por um esquema do `zod`, que também recusa citação fora do texto
  enviado (`quotes.ts`).
- `Cache-Control` só entra depois que a resposta deu certo. Erro sai com `no-store`,
  para a Vercel não guardar.
- O log de uso tem só o tipo do pedido, os tokens e o custo. Não registre pergunta nem
  resposta.
- Os testes usam o `FakeModel` de `@nestjs/ai/testing` e nunca chamam o DeepSeek.
