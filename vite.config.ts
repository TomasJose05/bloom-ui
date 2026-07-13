import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';

// Library-mode build: bundles src/index.ts into an ESM package and emits
// TypeScript declaration files. react / react-dom are kept external so the
// consuming app provides its own copy (they're peer dependencies).
// https://vite.dev/guide/build#library-mode
export default defineConfig({
  plugins: [
    react(),
    dts({
      include: ['src'],
      exclude: ['src/**/*.stories.tsx'],
      // Bundle all declarations into a single dist/index.d.ts
      rollupTypes: true,
    }),
  ],
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
    // Emit a single stylesheet (dist/bloom-ui.css) instead of per-chunk CSS.
    cssCodeSplit: false,
  },
});
