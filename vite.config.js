import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // /api ile başlayan istekleri Node sunucusuna yönlendir
    proxy: { "/api": "http://127.0.0.1:3001" },
  },
});
