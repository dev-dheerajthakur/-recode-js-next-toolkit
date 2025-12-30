// rollup.config.js
import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import typescript from "@rollup/plugin-typescript";
import preserveDirectives from "rollup-preserve-directives";
import postcss from "rollup-plugin-postcss";

export default {
  input: "src/index.ts",
  output: [
    {
      dir: "dist",
      format: "esm",
      sourcemap: true,
      preserveModules: true,  // This keeps files separate
      preserveModulesRoot: "src",
    },
  ],
  plugins: [
    postcss({
      modules: true,
      // extract: true,  // Extract all CSS to single file
      extract: "styles.css",  // Extract all CSS to single file
      minimize: true,
      sourceMap: true,
    }),
    typescript({
      tsconfig: "./tsconfig.json",
      declaration: true,
      declarationDir: "dist",
      rootDir: "src",
    }),
    resolve({
      extensions: ['.ts', '.tsx'],
    }),
    commonjs(),
    preserveDirectives(),
  ],
  external: ['react', 'react-dom', 'react/jsx-runtime'],
};
































// // rollup.config.js
// import resolve from "@rollup/plugin-node-resolve";
// import commonjs from "@rollup/plugin-commonjs";
// import typescript from "@rollup/plugin-typescript";
// import babel from "@rollup/plugin-babel";

// export default {
//   input: "src/index.ts",
//   output: [
//     {
//       dir: "dist",
//       format: "esm",
//       sourcemap: true,
//       preserveModules: true,
//       preserveModulesRoot: "src",
//     },
//   ],
//   plugins: [
//     resolve({
//       extensions: ['.ts', '.tsx', '.js', '.jsx'],
//     }),
//     typescript({
//       tsconfig: "./tsconfig.json",
//       declaration: true,
//       declarationDir: "dist",
//       rootDir: "src",
//       jsx: "preserve", // Important: preserve JSX for Babel
//     }),
//     babel({
//       babelHelpers: 'bundled',
//       extensions: ['.ts', '.tsx', '.js', '.jsx'],
//       presets: [
//         '@babel/preset-react',
//         '@babel/preset-typescript'
//       ],
//       // This preserves directives
//       exclude: 'node_modules/**',
//     }),
//     commonjs(),
//   ],
//   external: ['react', 'react-dom', 'react/jsx-runtime'],
// };