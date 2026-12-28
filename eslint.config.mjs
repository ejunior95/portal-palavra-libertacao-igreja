import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  // core/ vai virar um pacote compartilhado com o app em React Native: não pode
  // depender do Next, do DOM nem dos componentes do site.
  {
    files: ["core/**/*.{ts,tsx}"],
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
                "@/app/*",
                "@/components/*",
                "@/lib/*",
              ],
              message: "core/ é compartilhado com o app: não use Next nem web.",
            },
          ],
        },
      ],
      "no-restricted-globals": ["error", "window", "document", "navigator"],
    },
  },
]);

export default eslintConfig;
