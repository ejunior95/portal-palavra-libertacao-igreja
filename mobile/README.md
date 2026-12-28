# App

App da Comunidade Evangélica Palavra de Libertação, em React Native com
[Expo](https://docs.expo.dev) 58.

Por enquanto é o ponto de partida: uma tela com o nome e a frase da igreja, lidos
de [`packages/core/`](../packages/core/), os mesmos do site. As telas de verdade
são a Fase 4.

## Como abrir

Os comandos rodam na raiz do repositório.

**No navegador**, o jeito mais rápido:

```bash
npm run dev:mobile      # depois, tecle w
```

**No celular**, com o app [Expo Go](https://expo.dev/go) instalado:

```bash
npx -w mobile expo login            # só na primeira vez; a conta é grátis
npm run dev:mobile -- --tunnel
```

Aponte o celular para o QR code que aparece no terminal: no Android, pelo próprio
Expo Go; no iPhone, pela câmera. No iPhone, entre no Expo Go com a mesma conta.

O `--tunnel` é preciso porque o celular não enxerga a rede do WSL. Ele cria um
endereço na internet: enquanto o comando roda, quem tiver o link abre o app.

## Para quem está voltando ao React Native

- Cada tela é um arquivo em `src/app/`, como no Next.
- As pastas `android/` e `ios/` não ficam no repositório. O Expo as cria na hora
  de compilar, a partir do [`app.json`](app.json).
- Instale pacotes com `npx expo install <pacote>`, dentro de `mobile/`. Ele escolhe
  a versão que combina com o Expo 58.
- O React precisa ter a mesma versão no site e no app. Quem manda é o Expo.

Para conferir se está tudo certo, dentro de `mobile/`:

```bash
npx expo-doctor                 # versões e configuração
npx expo export -p android      # o app compila?
```

## Até as lojas

1. Trocar o ícone e a tela de abertura, em `assets/`. Ainda são os do modelo.
2. Escolher o identificador do app (`ios.bundleIdentifier` e `android.package`, no
   `app.json`). Costuma ser o domínio do site ao contrário e **não muda mais**
   depois de publicado.
3. Criar as contas: US$ 25 uma vez no Google e US$ 99 por ano na Apple. A Apple
   isenta entidades sem fins lucrativos, mas falta confirmar se vale no Brasil.
4. Compilar no [serviço da Expo](https://docs.expo.dev/build/setup/), que faz os
   dois na nuvem, sem precisar de um Mac.

O Expo Go serve para começar. Quando o app usar algo que ele não traz, troque-o por
uma [versão de desenvolvimento](https://docs.expo.dev/develop/development-builds/introduction/)
do próprio app.
