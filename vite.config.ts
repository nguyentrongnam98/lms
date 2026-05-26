import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@/app': path.resolve(__dirname, 'src/app'),
      '@/modules': path.resolve(__dirname, 'src/modules'),
      '@/shared': path.resolve(__dirname, 'src/shared'),
      '@/mocks': path.resolve(__dirname, 'src/mocks'),
    },
  },
});
