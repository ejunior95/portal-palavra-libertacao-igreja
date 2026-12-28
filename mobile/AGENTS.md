# App

React Native com Expo 58 e Expo Router. As regras gerais e as do `@cepl/core` estão
no [`AGENTS.md` da raiz](../AGENTS.md).

O Expo muda bastante entre versões. Antes de escrever código, leia a documentação
da versão certa: https://docs.expo.dev/versions/v58.0.0/

- Cada tela é um arquivo em `src/app/`. O resto do código fica em `src/`,
  importado com `@/`.
- Instale pacotes com `npx expo install <pacote>`, dentro de `mobile/`: ele escolhe a
  versão que combina com o Expo.
- `react` e `react-dom` precisam ter a mesma versão aqui e em `web/`. Com duas no
  repositório, o app pode carregar a errada e quebrar.
- `android/` e `ios/` são gerados no build e não entram no git. Configuração nativa
  vai no `app.json`.
- O navegador serve só para desenvolver. O que vale é Android e iOS.
- Não defina `ios.bundleIdentifier` nem `android.package` sem perguntar: depois de
  publicados, não mudam mais.
- Além dos comandos da raiz, confira com `npx expo-doctor` e
  `npx expo export -p android`, dentro de `mobile/`.
