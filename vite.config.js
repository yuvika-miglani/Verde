

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

import cesium from 'vite-plugin-cesium';


export default defineConfig({
  base: './',
  plugins: [react(), cesium()],
  
  server: {
    host: true,
    port: 3000
  },

  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks: {
          cesium: ['cesium'],
          react: ['react', 'react-dom'],
          router: ['react-router-dom'],
          animation: ['framer-motion', 'react-spring'],
          particles: ['react-tsparticles', 'tsparticles']
        }
      }
    }
  },

  define: {
    'process.env': {},
   
     'CESIUM_BASE_URL': JSON.stringify('/cesium')
  },

  resolve: {
    alias: {
      '@': '/src',
       cesium: path.resolve(__dirname, 'node_modules/cesium/Build/Cesium')
    
      
    }
  },

  optimizeDeps: {
    exclude: ['cesium']
  },

  assetsInclude: ['**/*.glsl'],

  esbuild: {
    drop: ['console', 'debugger']
  }
})
