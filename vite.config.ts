import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5175,
    // HTTP wie zuvor — iPhone im gleichen WLAN ohne Zertifikat-Warnung
    https: false,
    fs: {
      allow: ['..'],
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
