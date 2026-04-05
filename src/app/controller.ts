import { IinaHost } from '../platform/iina'
import { MenuService } from '../services/menu'
import {MediaManagerCommandError, MediaManagerService} from '../services/media-manager'
import { PreferencesService } from '../services/preferences'
import { normalizeFileUrl } from '../shared/paths'
import { createKeyBindingGenerator } from '../shared/key-binding'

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
  function createTagHandler(contextDir: string, filepath: string): () => void {
    return async function () {
      try {
        const tagName = host.prompt('Create new tag')
        if (tagName === null) {
          throw new Error('No tag passed')
        }

        await mediaManager.createTag(contextDir, tagName)
        host.notify(`Tag '${tagName}' created`)
        await refreshTags(contextDir, filepath)
      } catch (error) {
        const msg = error instanceof Error ? error.message : String(error)
        const payload = error instanceof MediaManagerCommandError ? error.stderr : undefined
        host.notify(msg, payload)
      }
    }
  }

  function deleteTagHandler(contextDir: string, filepath: string): () => void {
    return async function () {
      try {
        const tagName = host.prompt('Delete new tag')
        if (tagName === null) {
          throw new Error('No tag passed')
        }

        await mediaManager.deleteTag(contextDir, tagName)
        host.notify(`Tag '${tagName}' deleted`)
        await refreshTags(contextDir, filepath)
      } catch (error) {
        const msg = error instanceof Error ? error.message : String(error)
        const payload = error instanceof MediaManagerCommandError ? error.stderr : undefined
        host.notify(msg, payload)
      }
    }
  }

  function toggleTagHandler(contextDir: string, filepath: string, fileTags: string[]): (tagName: string) => void {
    const fileTagsSet = new Set(fileTags)
    return async function (tagName: string): Promise<void> {
      try {
        if (!fileTagsSet.has(tagName)) {
          await mediaManager.assignTag(contextDir, filepath, tagName)
          host.notify(`Tag '${tagName}' assigned`)
        } else {
          await mediaManager.revokeTag(contextDir, filepath, tagName)
          host.notify(`Tag '${tagName}' revoked`)
        }

        await refreshTags(contextDir, filepath)
      } catch (error) {
        const msg = error instanceof Error ? error.message : String(error)
        const payload = error instanceof MediaManagerCommandError ? error.stderr : undefined
        host.notify(msg, payload)
      }
    }
  }

  function applyOverlayMode(
    mode: 'none' | 'non_clickable' | 'clickable',
    contextDir: string,
    filepath: string,
    allTags: string[],
    fileTags: string[],
  ): void {
    if (mode === 'none') {
      iina.overlay.hide()
      return
    }

    iina.overlay.loadFile("./dist/overlay.html")
    iina.overlay.setClickable(mode === 'clickable')
    const generator = createKeyBindingGenerator(preferences.keyBindingPrefixes(), allTags.length)
    const keyBindings = Array.from(generator)

    iina.overlay.onMessage("ready", () => {
      iina.overlay.postMessage("tags", {allTags, fileTags, keyBindings})
    })
    iina.overlay.onMessage("toggle-tag", async ({tag}: {tag: string}) => {
      const onToggleTag = toggleTagHandler(contextDir, filepath, fileTags)
      await onToggleTag(tag)
    })
    iina.overlay.show()
  }

  async function refreshTags(contextDir: string, filepath: string): Promise<void> {
    const allTags = await mediaManager.listTags(contextDir)
    const fileTags = await mediaManager.fileTags(contextDir, filepath)

    const onCreateTag = createTagHandler(contextDir, filepath)
    const onDeleteTag = deleteTagHandler(contextDir, filepath)
    const onToggleTag = toggleTagHandler(contextDir, filepath, fileTags)
    const currentMode = preferences.overlayMode()
    applyOverlayMode(currentMode, contextDir, filepath, allTags, fileTags)

    const onSelectOverlayMode = (mode: 'none' | 'non_clickable' | 'clickable') => {
      preferences.setOverlayMode(mode)
      refreshTags(contextDir, filepath)
    }

    menu.clear()
    menu.renderChangeTags(onCreateTag, onDeleteTag)
    menu.renderAllTags(fileTags, allTags, onToggleTag)
    menu.renderOverlay(currentMode, onSelectOverlayMode)
    menu.finalize()
  }

  async function handleFileLoaded(url: string): Promise<void> {
    const filepath = normalizeFileUrl(url)
    const contextDir = getContext(filepath, preferences.contextDirs())

    // TODO: get rid from database filename
    if (!host.exists(contextDir + "/media.sqlite3")) {
      host.console.warn("Database doesn't exists. Creating...")
      await mediaManager.init(contextDir)
    }

    if (!await mediaManager.isSynced(contextDir, filepath)) {
      host.console.warn(`Filepath ${filepath} not synced. Syncing...`)
      await mediaManager.syncFile(contextDir, filepath)
    }

    await refreshTags(contextDir, filepath)
  }

  function handleFileEnded(): void {
    menu.clear()
  }

  return {
    handleFileLoaded,
    handleFileEnded,
  }
}

function getContext(filepath: string, contextDirs: string[]): string {
  for (const contextDir of contextDirs) {
    if (filepath.startsWith(contextDir)) {
      return contextDir
    }
  }

  throw new Error(`Database not matched for ${filepath}`)
}
