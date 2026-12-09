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
        manualChunks(id) {
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/scheduler/') ||
            id.includes('node_modules/react-router')
          ) {
            return 'vendor-react';
          }
          if (
            id.includes('node_modules/motion') ||
            id.includes('node_modules/framer-motion')
          ) {
            return 'vendor-motion';
          }
          if (
            id.includes('/src/i18n/translationsDeEn') ||
            id.includes('/src/i18n/dynamicPatterns')
          ) {
            return 'i18n-dictionary';
          }
          return undefined;
        },
      },
    },
  },
});
