import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  base: '/Advance-Birthday-Wishes-Alage/',
  plugins: [react(), tailwindcss()],
});