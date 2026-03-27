import { extractDirname, normalizeFileUrl} from '../utils/file'

export async function onFileLoaded(url: string) {
  const filepath = normalizeFileUrl(url)
  const databasePath = findDatabase(filepath)
  if (!databasePath) {
    const { console } = iina
    console.warn("database not found")
    return
  }
  if (!databaseExists(databasePath)) {
    const { console } = iina
    console.warn("database doesn't exist")
    return
  }

  const tags = await extractTags(databasePath)

  const { menu } = iina
  menu.removeAllItems()
  const tagItem = menu.item('tags')
  for (const tag of tags) {
    tagItem.addSubMenuItem(menu.item(tag, () => {

    }, {
      keyBinding: keyBinding,
    }))
  }

  menu.addItem(tagItem)
}

async function extractTags(databasePath: string): Promise<string[]> {
  const { utils } = iina
  const { status, stdout, stderr } = await utils.exec('sqlite3', [databasePath, 'list_tags'])
  if (status !== 0) {
    throw new Error(stderr)
  }
  return stdout.split("\n")
}

function databaseExists(databasePath: string): boolean {
  const { file } = iina

  return file.exists(databasePath)
}

function findDatabase(filepath: string): string | undefined {
  for (const databasePath of databasePaths()) {
    const dirname = extractDirname(databasePath)
    if (filepath.startsWith(dirname)) {
      return databasePath
    }
  }

  return undefined
}

function databasePaths(): string[] {
  const { preferences } = iina
  const databasePathsRaw = preferences.get('database_paths') as string | undefined
  if (!databasePathsRaw) {
    console.warn("No database paths available")
    return []
  }

  return databasePathsRaw.split(';').map(p => p.trim())
}