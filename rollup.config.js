import {defineConfig} from 'rollup'
import typescript from "@rollup/plugin-typescript";
import { createNotifyPlugin } from './scripts/notify-plugin.js';

const notify = createNotifyPlugin(2)

export default defineConfig([
  {
    input: 'src/main.ts',
    output: {
      file: 'dist/main.js',
      format: 'esm',
      sourcemap: true,
    },
    plugins: [typescript(), notify()],
  },
  {
    input: 'src/global.ts',
    output: {
      file: 'dist/global.js',
      format: 'esm',
      sourcemap: true,
    },
    plugins: [typescript(), notify()],
  },
])
