import { defineConfig } from "vitest/config";

export default defineConfig({
  // Usa os atalhos de caminho do tsconfig.json, se houver algum.
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    include: ["src/**/*.spec.ts"],
  },
});
