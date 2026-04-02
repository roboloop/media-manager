import {defineConfig} from 'rollup'
import typescript from "@rollup/plugin-typescript";
import {createNotifyPlugin} from './scripts/notify-plugin.mjs';
import copy from 'rollup-plugin-copy'
import {renderTemplate} from "./scripts/render-preferences-template.mjs";
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import watchDir from "./scripts/watch-dir.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const notify = createNotifyPlugin(3)

export default defineConfig([
  {
    watch: {
      include: ['src/**', 'ui/**']
    },
    input: 'src/main.ts',
    output: {
      file: 'dist/main.js',
      format: 'esm',
      sourcemap: true,
    },
    plugins: [
      watchDir('ui'),
      typescript(),
      notify(),
      copy({
        hook: 'writeBundle',
        targets: [
          {
            src: 'ui/preferences/preferences.html',
            dest: 'dist',
            transform: (contents) => renderTemplate(contents.toString()),
          },
          {src: 'ui/preferences/preferences.css', dest: 'dist'},
          {src: 'ui/overlay/overlay.html', dest: 'dist'},
          {src: 'ui/overlay/overlay.css', dest: 'dist'},
        ],
      }),
    ],
  },
  {
    input: 'src/overlay.ts',
    output: {
      file: 'dist/overlay.js',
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
