# Back

NestJS 12, em módulos ES, com Vitest. As regras gerais estão no
[`AGENTS.md` da raiz](../AGENTS.md).

- Imports relativos terminam em `.js`, mesmo apontando para um `.ts`.
- A porta vem da variável `PORT`, que o Railway define. Na máquina, é a 3001.
- `GET /health` precisa continuar respondendo 200: é por ela que o Railway sabe que
  a versão nova pode entrar no ar.
- Teste de unidade fica ao lado do código (`*.spec.ts`). Teste pela rota fica em
  `test/` e roda com `npm run test:e2e -w back`.
- O back ainda não lê o `@cepl/core`: ele roda JavaScript compilado, e o pacote é
  TypeScript puro. Quando precisar, dê ao `core` uma etapa de build.
- No `Dockerfile`, `prod` precisa ser o último estágio, porque é o que o Railway
  constrói. Não use `--mount=type=cache`: lá ele exige um formato próprio.
- O `--no-shell` do `start:dev` é necessário no Docker. Sem ele, o Nest depende do
  comando `ps`, que a imagem não tem, e não reinicia ao salvar.
