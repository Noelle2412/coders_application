import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Forward API calls to the Express backend (avoids CORS in development)
    proxy: {
      "/graphql": process.env.VITE_BACKEND_URL || "http://localhost:3005",
      "/coders": process.env.VITE_BACKEND_URL || "http://localhost:3005",
    },
  },
});
