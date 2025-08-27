import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    reporters: "verbose",
    environment: "jsdom",
    globals: true,
    include: ["**/*.test.ts"],
    exclude: ["node_modules", "dist", ".idea", ".git", ".cache"],
    coverage: {
      enabled: true,
      provider: "v8",
      reporter: ["text", "json", "html"],
    },
  },
});
