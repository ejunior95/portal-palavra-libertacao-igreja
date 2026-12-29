import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default defineConfig([
  // Gerado por scripts/import-bible.ts: são 4 MB de texto.
  globalIgnores(["content/bible/"]),
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  // O site e o app leem este pacote: ele não pode depender do Next, do DOM, do
  // React Native nem do código de um dos dois.
  {
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "next",
                "next/*",
                "react-dom",
                "react-dom/*",
                "react-native",
                "react-native/*",
                "react-native-*",
                "expo",
                "expo/*",
                "expo-*",
                "@/*",
                "**/web/**",
                "**/mobile/**",
                "**/back/**",
              ],
              message:
                "@cepl/core é compartilhado: não use Next, web nem React Native.",
            },
          ],
        },
      ],
      "no-restricted-globals": ["error", "window", "document", "navigator"],
    },
  },
]);
