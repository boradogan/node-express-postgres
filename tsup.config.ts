import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  clean: true,
  sourcemap: true,
  // This tells tsup: "Don't treat this package as an external dependency.
  // Instead, pull its code inside the bundle."
  noExternal: ['@remax-terminal/shared'], 
});