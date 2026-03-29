import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    TanStackRouterVite({ autoCodeSplitting: true }),
    react(),
    tailwindcss(),
  ],
  optimizeDeps: {
    exclude: ["./src/routes.ts"],
  },
  resolve: {
    alias: {
      "@": "/src",
      "@repo/common-utils/types": "/src/lib/repo/common-utils/types.ts",
      "@repo/common-utils": "/src/lib/repo/common-utils/index.ts",
      "@repo/env/client": "/src/lib/repo/env/client.ts",
    },
  },
  esbuild: {
    // Remove console.log and debugger in production
    drop: mode === "production" ? ["console", "debugger"] : [],
  },
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React runtime
          "vendor-react": ["react", "react-dom"],
          // TanStack Router
          "vendor-router": ["@tanstack/react-router"],
          // Icons (lucide is very large)
          "vendor-icons": ["lucide-react"],
        },
      },
    },
  },
}));
