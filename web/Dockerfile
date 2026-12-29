# Imagem do site para testes locais. Quem publica é a Vercel, que não usa este
# arquivo. O contexto é a raiz do repositório, onde fica o package-lock.json:
#   docker build -f web/Dockerfile .

FROM node:24-slim AS dev
USER node
WORKDIR /app
# Só as listas de pacotes primeiro: mudar o código não reinstala nada.
COPY --chown=node:node package.json package-lock.json ./
COPY --chown=node:node packages/core/package.json packages/core/
COPY --chown=node:node web/package.json web/
RUN npm ci -w web && npm cache clean --force
COPY --chown=node:node packages/core packages/core
COPY --chown=node:node web web
CMD ["npm", "run", "dev", "-w", "web"]

FROM dev AS prod
# O Next grava estes endereços durante o build. O do back também vale depois, nas
# páginas que nascem na primeira visita.
ARG NEXT_PUBLIC_SITE_URL
ARG BACK_URL
ENV BACK_URL=$BACK_URL
RUN npm run build -w web
CMD ["npm", "run", "start", "-w", "web"]
