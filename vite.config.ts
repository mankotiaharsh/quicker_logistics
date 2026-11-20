import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Served from the root of https://quickerlogistics.ca/
  base: '/',
  plugins: [react()],
});
