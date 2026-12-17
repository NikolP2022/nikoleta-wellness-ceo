import { defineConfig } from 'vite';
export default defineConfig({
  build: {
    outDir: 'www',
    emptyOutDir: false,
    lib: { entry: 'native/entry.js', formats: ['es'], fileName: () => 'native-bridge.js' }
  }
});
