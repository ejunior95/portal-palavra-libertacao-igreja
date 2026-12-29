# Imagem do back, a mesma nos testes locais e no Railway. O contexto é a raiz do
# repositório, onde fica o package-lock.json:
#   docker build -f back/Dockerfile .

FROM node:24-slim AS dev
USER node
WORKDIR /app
# Só as listas de pacotes primeiro: mudar o código não reinstala nada.
COPY --chown=node:node package.json package-lock.json ./
COPY --chown=node:node packages/core/package.json packages/core/
COPY --chown=node:node back/package.json back/
RUN npm ci -w back && npm cache clean --force
COPY --chown=node:node packages/core packages/core
COPY --chown=node:node back back
CMD ["npm", "run", "start:dev", "-w", "back"]

FROM dev AS build
RUN npm run build -w back

# Precisa ser o último estágio: é o que o Railway constrói.
FROM node:24-slim AS prod
ENV NODE_ENV=production
USER node
WORKDIR /app
COPY --chown=node:node package.json package-lock.json ./
COPY --chown=node:node packages/core/package.json packages/core/
COPY --chown=node:node back/package.json back/
RUN npm ci -w back --omit=dev && npm cache clean --force
# O core vai como está: o Node lê TypeScript direto.
COPY --chown=node:node packages/core packages/core
COPY --chown=node:node --from=build /app/back/dist back/dist
CMD ["node", "back/dist/main.js"]
