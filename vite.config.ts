import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

// GitHub Pages sert le prototype sous /yankee-burger-app/ ; en développement on reste à la racine.
// `isPreview` : la prévisualisation doit servir le build sous le même chemin que lui.
export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/yankee-burger-app/" : "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },
  server: { port: 5173 },
}));
