import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import process from "node:process";
import { fileURLToPath } from "node:url";

const apiTarget = process.env.VITE_DEV_API_TARGET || "http://127.0.0.1:5000";
const frontendSource = fileURLToPath(new URL("./src", import.meta.url));

export default defineConfig({
  plugins: [tailwindcss(), react(), babel({ presets: [reactCompilerPreset()] })],
  resolve: {
    alias: { "@": frontendSource },
  },
  // Vercel serves root public/ through its CDN; local Express also serves this output.
  build: {
    outDir: "../public",
    emptyOutDir: true,
  },
  build: {
    outDir: "../public",
    emptyOutDir: true,
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    proxy: {
      "/api": { target: apiTarget, changeOrigin: true },
      "/health": { target: apiTarget, changeOrigin: true },
      "/docs": { target: apiTarget, changeOrigin: true },
    },
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
  },
});
