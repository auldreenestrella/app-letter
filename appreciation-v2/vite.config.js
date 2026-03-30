import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  // Set root to the folder with index.html
  root: path.resolve(__dirname, 'appreciation-v2'),
  build: {
    // Output folder relative to repo root
    outDir: path.resolve(__dirname, 'dist'),
    emptyOutDir: true, // clear the folder before build
  },
});