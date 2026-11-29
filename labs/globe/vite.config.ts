import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';
import { scopeLabCss } from '../scopeLabCss';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/labs/globe/' : '/',
  plugins: [vue(), tailwindcss(), scopeLabCss('globe')],
  build: {
    outDir: resolve(__dirname, '../../apps/blog/public/labs/globe'),
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(__dirname, 'src/main.ts'),
      output: {
        entryFileNames: 'bundle.js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'style.css';
          }
          return 'assets/[name]-[hash][extname]';
        },
        format: 'es'
      }
    }
  }
}));
