// import { defineConfig } from 'tsup'

// export default defineConfig({
//   format: ["cjs", "esm"],
//   entry: ["./src/index.ts"],
//   dts: true,
//   shims: true,
//   skipNodeModulesBundle: true,
//   clean: true
// })

// tsup.config.ts
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  splitting: false,
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  loader: {
    '.css': 'css'
  }
});

