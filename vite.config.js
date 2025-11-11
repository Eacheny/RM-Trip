import { fileURLToPath, URL } from 'node:url' 
import vue from '@vitejs/plugin-vue' 
import { defineConfig } from 'vite'
import vueDevTools from 'vite-plugin-vue-devtools'
import Components from 'unplugin-vue-components/vite';
import { VantResolver } from 'unplugin-vue-components/resolvers';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(), 
    vueDevTools(),
     Components({
      resolvers: [VantResolver()],
      
    }),
  ],
  resolve: {
    //  extensions: ['.ts', '.js', '.mjs'], 
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
