import { defineConfig } from "vite";
import path from "path";

// Scripts des autres sites Kemeted (voir src/outils) : un fichier autonome par mode,
//   vite build -c vite.outils.config.ts --mode interface   → public/outils/kemeted-interface.js
//   vite build -c vite.outils.config.ts --mode edition     → public/outils/kemeted-edition.js
export default defineConfig(({ mode }) => ({
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  publicDir: false,
  build: {
    outDir: "public/outils",
    emptyOutDir: false,
    lib: {
      entry: path.resolve(__dirname, `src/outils/${mode}.ts`),
      formats: ["iife"],
      name: `kemeted_${mode}`,
      fileName: () => `kemeted-${mode}.js`,
    },
  },
}));
