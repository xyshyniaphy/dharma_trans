import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cloudflare } from "@cloudflare/vite-plugin";

// rollup-plugin-visualizer removed: it hangs the vite 8 (rolldown) client build.
export default defineConfig({
  plugins: [
    react(),
    cloudflare(),
  ],
  build: {
    target: 'es2015' // Add this line to ensure async/await is transpiled
  },
  resolve: {
    alias: {
      react: 'react',
      'react-dom': 'react-dom',
    },
  },
});
