import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "VITE_");

  if (mode === "production") {
    const apiUrl = env.VITE_API_URL;

    if (!apiUrl) {
      throw new Error("VITE_API_URL is required for production builds");
    }

    if (!apiUrl.startsWith("https://")) {
      throw new Error("VITE_API_URL must use HTTPS in production");
    }
  }

  return {
    plugins: [react()],
    build: {
      sourcemap: false,
    },
    server: {
      port: 6969, // Change this to whatever port you want (e.g., 3000, 3001, etc.)
      proxy: {
        "/api": {
          target: env.VITE_API_PROXY_TARGET || "http://localhost:5000",
          changeOrigin: true,
        },
      },
    },
  };
});
