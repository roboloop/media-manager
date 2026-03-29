import {Menu} from "./types";
import { createKeyBindingGenerator} from '../helpers/keyBinding'
import {Preferences} from "../preferences/types";

function handle(iinaGlobal: IINA.IINAGlobal) {
  iinaGlobal.core.osd("clicked")
}

export function createMenu(iinaGlobal: IINA.IINAGlobal, preferences: Preferences): Menu {
  const fileTagsTitle = "File tags"
  const allTagsTitle = "All tags"
  const addTag = "Add tag"

  function init(): void {
    const fileTags = iinaGlobal.menu.item(fileTagsTitle, undefined, {enabled: false})
    const allTags = iinaGlobal.menu.item(allTagsTitle, undefined, {enabled: false})

    iinaGlobal.menu.addItem(fileTags)
    iinaGlobal.menu.addItem(allTags)
  }

  function clear(): void {
    iinaGlobal.menu.removeAllItems()
  }

  function initFileTags(tags: string[]): void {
    if (tags.length === 0) {
      tags = ["No tags"]
    }

    const menu = iinaGlobal.menu.item(fileTagsTitle, undefined, {enabled: false})
    for (const tag of tags) {
      const item = iinaGlobal.menu.item(tag, undefined, {enabled: false})
      menu.addSubMenuItem(item)
    }

    iinaGlobal.menu.addItem(menu)
  }

  function initAllTags(tags: string[]): void {
    if (tags.length === 0) {
      const menu = iinaGlobal.menu.item(fileTagsTitle)
      const item = iinaGlobal.menu.item('No tags', undefined, {enabled: false})
      menu.addSubMenuItem(item)
      return
    }

    const generator = createKeyBindingGenerator(preferences.keyBindingPrefixes(), tags.length)

    const menu = iinaGlobal.menu.item(allTagsTitle)
    for (const tag of tags) {
      const result = generator.next()
      const keyBinding = result.done ? '' : result.value
      const tagMenu = iinaGlobal.menu.item(tag, () => {
        iinaGlobal.core.osd(`clicked ${tag}`)
        tagMenu.selected = !tagMenu.selected
      }, {enabled: true, keyBinding: keyBinding, selected: true})
      menu.addSubMenuItem(tagMenu)
    }
    generator.return()

    iinaGlobal.menu.addItem(menu)
  }

  function initAddTag(handler: () => void): void {
    const menu = iinaGlobal.menu.item(addTag, handler, {enabled: true, keyBinding: "Shift+Alt+A"})
    iinaGlobal.menu.addItem(menu)
  }

  return {
    init,
    clear,
    initFileTags,
    initAllTags,
    initAddTag,
  }
}