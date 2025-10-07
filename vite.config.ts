import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base:'/lms',
  server: {
    host: '0.0.0.0',
    port: 5004,
    allowedHosts: true,
    // No proxy needed - using deployed API directly
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
