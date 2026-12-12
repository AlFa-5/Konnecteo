import { defineConfig } from 'vite';

export default defineConfig({
  server: { host: '0.0.0.0', port: 3000, strictPort: true },
  preview: { host: '0.0.0.0', port: 3000, strictPort: true },
  build: {
    target: 'es2020',
    sourcemap: false,
    // Le chunk standard Three.js est ~524 kB minifié (~132 kB gzip) et reste autonome.
    chunkSizeWarningLimit: 540,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'three-vendor';
          if (id.includes('/node_modules/bootstrap/')) return 'bootstrap-vendor';
        }
      }
    }
  }
});
