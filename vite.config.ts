import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/lucide-react/')
          ) {
            return 'vendor-react';
          }
          if (
            id.includes('node_modules/d3-geo/') ||
            id.includes('node_modules/topojson-client/') ||
            id.includes('node_modules/world-atlas/')
          ) {
            return 'vendor-geo';
          }
        },
      },
    },
  },
});
