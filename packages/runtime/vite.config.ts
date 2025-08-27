import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "./src/index.ts",
      name: "EntropyReset",
      formats: ["es"],
      fileName: (format) => `entropy-reset.${format}.js`, // Имена файлов
    },
    rollupOptions: {
      output: {
        format: "esm",
      },
    },
  },
});
