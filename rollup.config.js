import {defineConfig} from 'rollup'
import typescript from "@rollup/plugin-typescript";
import {createNotifyPlugin} from './scripts/notify-plugin.mjs';
import copy from 'rollup-plugin-copy'
import {renderTemplate} from "./scripts/render-preferences-template.mjs";

const notify = createNotifyPlugin(2)

export default defineConfig([
  {
    input: 'src/main.ts',
    output: {
      file: 'dist/main.js',
      format: 'esm',
      sourcemap: true,
    },
    plugins: [
      typescript(),
      notify(),
      copy({
        hook: 'writeBundle',
        targets: [
          {
            src: 'ui/preferences.html',
            dest: 'dist',
            transform: (contents) => renderTemplate(contents.toString()),
          },
        ],
      }),
    ],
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
