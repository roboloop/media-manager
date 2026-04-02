import { readdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

export default function watchDir(dir) {
  const absDir = resolve(__dirname, '../', dir)
  return {
    name: 'watch-dir',
    buildStart() {
      for (const file of readdirSync(absDir, { recursive: true, withFileTypes: true })) {
        if (file.isFile()) {
          this.addWatchFile(resolve(file.parentPath, file.name))
        }
      }
    }
  }
}
