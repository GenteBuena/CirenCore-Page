import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  appType: "spa",
  base: "./",
  plugins: [react()],
  root: ".",
  server: {
    host: "127.0.0.1",
  },
  build: {
    target: "es2020",
    cssCodeSplit: true,
    outDir: "dist",
    emptyOutDir: true,
  },
});
