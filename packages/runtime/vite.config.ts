import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

export default defineConfig({
  build: {
    lib: {
      entry: "./src/index.ts",
      name: "EntropyReset",
      formats: ["es"],
      fileName: (format) => `entropy-reset.${format}.js`,
    },
    rollupOptions: {
      output: {
        format: "esm",
      },
    },
  },
  plugins: [
    dts({
      insertTypesEntry: true,
    }),
  ],
});
