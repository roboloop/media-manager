import { IinaHost } from '../platform/iina'
import { createKeyBindingGenerator } from '../shared/key-binding'
import { PreferencesService } from './preferences'

export function createMenuService(host: IinaHost, preferences: PreferencesService) {
  const fileTagsTitle = 'File tags'
  const allTagsTitle = 'All tags'
  const addTagTitle = 'Add tag'

  function clear(): void {
    host.menu.removeAllItems()
  }

  function render({
    fileTags,
    allTags,
    onAddTag,
  }: {
    fileTags: string[]
    allTags: string[]
    onAddTag: () => void
  }): void {
    clear()
    renderFileTags(fileTags)
    renderAllTags(allTags)
    renderAddTag(onAddTag)
  }

  function renderFileTags(tags: string[]): void {
    const root = host.menu.item(fileTagsTitle, undefined, {enabled: false})
    const items = tags.length > 0 ? tags : ['No tags']

    for (const tag of items) {
      const item = host.menu.item(tag, undefined, {enabled: false})
      root.addSubMenuItem(item)
    }

    host.menu.addItem(root)
  }

  function renderAllTags(tags: string[]): void {
    const root = host.menu.item(allTagsTitle)

    if (tags.length === 0) {
      const item = host.menu.item('No tags', undefined, {enabled: false})
      root.addSubMenuItem(item)
      host.menu.addItem(root)
      return
    }

    const generator = createKeyBindingGenerator(preferences.keyBindingPrefixes(), tags.length)

    for (const tag of tags) {
      const result = generator.next()
      const keyBinding = result.done ? '' : result.value
      const tagMenu = host.menu.item(tag, () => {
        host.notify(`clicked ${tag}`)
        tagMenu.selected = !tagMenu.selected
      }, {enabled: true, keyBinding, selected: true})
      root.addSubMenuItem(tagMenu)
    }

    generator.return()
    host.menu.addItem(root)
  }

  function renderAddTag(handler: () => void): void {
    const item = host.menu.item(addTagTitle, handler, {enabled: true, keyBinding: 'Shift+Alt+A'})
    host.menu.addItem(item)
  }

  return {
    clear,
    render,
  }
}

export type MenuService = ReturnType<typeof createMenuService>
