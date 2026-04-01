import {IinaHost} from '../platform/iina'
import {createKeyBindingGenerator} from '../shared/key-binding'
import {PreferencesService} from './preferences'

export function createMenuService(host: IinaHost, preferences: PreferencesService) {
  const allTagsTitle = 'All tags'
  const createTagTitle = 'Create tag'
  const deleteTagTitle = 'Delete tag'

  function renderAllTags(fileTags: string[], allTags: string[], onToggleTag: (tag: string) => void): void {
    const root = host.menu.item(allTagsTitle)

    if (allTags.length === 0) {
      const item = host.menu.item('No tags', undefined, {enabled: false})
      root.addSubMenuItem(item)
      host.menu.addItem(root)
      return
    }

    const fileTagSet = new Set(fileTags)
    const generator = createKeyBindingGenerator(preferences.keyBindingPrefixes(), allTags.length)

    for (const tag of allTags) {
      const result = generator.next()
      const keyBinding = result.done ? '' : result.value
      const tagMenu = host.menu.item(tag, () => {
        onToggleTag(tag)
      }, {
        enabled: true,
        keyBinding,
        selected: fileTagSet.has(tag),
      })
      root.addSubMenuItem(tagMenu)
    }

    generator.return()
    host.menu.addItem(root)
  }

  function renderChangeTags(onCreateTag: () => void, onDeleteTag: () => void): void {
    const createTagMenu = host.menu.item(createTagTitle, onCreateTag, {enabled: true, keyBinding: 'Shift+Alt+C'})
    const deleteTagMenu = host.menu.item(deleteTagTitle, onDeleteTag, {enabled: true, keyBinding: 'Shift+Alt+D'})
    const item = host.menu.item("Change tags")
    item.addSubMenuItem(createTagMenu)
    item.addSubMenuItem(deleteTagMenu)
    host.menu.addItem(item)
  }

  function clear(): void {
    host.menu.removeAllItems()
  }

  function finalize(): void {
    host.menu.forceUpdate()
  }

  return {
    clear,
    renderAllTags,
    renderChangeTags,
    finalize,
  }
}

export type MenuService = ReturnType<typeof createMenuService>
