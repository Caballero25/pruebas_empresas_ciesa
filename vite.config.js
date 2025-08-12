import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// Proxy de /api al backend Express
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "https://empresas-ciesa-api-production.up.railway.app",
        //target: "http://localhost:7001",
        changeOrigin: true,
      },
    },
  },
})
