import { IinaHost } from '../platform/iina'
import { MenuService } from '../services/menu'
import { MediaManagerService } from '../services/media-manager'
import { PreferencesService } from '../services/preferences'
import { normalizeFileUrl } from '../shared/paths'

export function createController({
  host,
  menu,
  mediaManager,
  preferences,
}: {
  host: IinaHost
  menu: MenuService
  mediaManager: MediaManagerService
  preferences: PreferencesService
}) {
  async function handleFileLoaded(url: string): Promise<void> {
    const filepath = normalizeFileUrl(url)
    const contextDir = findContext(filepath, preferences.contextDirs())

    if (!host.exists(contextDir)) {
      await mediaManager.init(contextDir)
    }

    await refreshTags(contextDir, filepath)
  }

  function handleFileEnded(): void {
    menu.clear()
  }

  async function refreshTags(contextDir: string, filepath: string): Promise<void> {
    const fileTags = await mediaManager.listTags(contextDir, filepath)
    const allTags = await mediaManager.listAllTags(contextDir)

    menu.render({
      fileTags,
      allTags,
      onAddTag: async () => {
        try {
          const tag = host.prompt('Add new tag')
          if (tag === null) {
            throw new Error('No tag passed')
          }

          await mediaManager.addTag(contextDir, filepath, tag)
          host.notify(`Tag '${tag}' added`)
          await refreshTags(contextDir, filepath)
        } catch (error) {
          const msg = error instanceof Error ? error.message : String(error)
          host.notify(msg)
        }
      },
    })
  }

  return {
    handleFileLoaded,
    handleFileEnded,
  }
}

function findContext(filepath: string, contextDirs: string[]): string {
  for (const contextDir of contextDirs) {
    if (filepath.startsWith(contextDir)) {
      return contextDir
    }
  }

  throw new Error(`Database not matched for ${filepath}`)
}
