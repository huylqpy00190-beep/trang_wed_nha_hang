import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@core': '/src/core',
      '@shared': '/src/shared',
      '@styles': '/src/styles',
      '@assets': '/src/assets',
      '@animations': '/src/animations',
      '@primitives': '/src/primitives',
      '@platform': '/src/platform',
      '@sites': '/src/sites',
      '@i18n': '/src/i18n',
    },
  },
  css: {
    modules: {
      localsConvention: 'camelCase',
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['motion'],
        },
      },
    },
  },
});
