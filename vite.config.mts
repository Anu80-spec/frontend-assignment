import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true, // This is the crucial part that provides Jest-like globals
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
  },
});