# App no navegador, só para desenvolvimento. O app das lojas não sai daqui: quem
# compila é o serviço da Expo. O contexto é a raiz do repositório, onde fica o
# package-lock.json:
#   docker build -f mobile/Dockerfile .

FROM node:24-slim
USER node
WORKDIR /app
# Só as listas de pacotes primeiro: mudar o código não reinstala nada.
COPY --chown=node:node package.json package-lock.json ./
COPY --chown=node:node packages/core/package.json packages/core/
COPY --chown=node:node mobile/package.json mobile/
RUN npm ci -w mobile && npm cache clean --force
COPY --chown=node:node packages/core packages/core
COPY --chown=node:node mobile mobile
CMD ["npm", "run", "start", "-w", "mobile"]
