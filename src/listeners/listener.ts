import { normalizeFileUrl } from '../helpers/file'
import {Preferences} from "../preferences/types";
import {File} from "../file/types";
import {Exec } from "../exec/types";
import {Menu} from "../menu/types";
import {Utils} from "../utils/types";
import {Core} from "../core/types";

export async function onFileLoaded(
  core: Core,
  exec: Exec,
  file: File,
  preferences: Preferences,
  menu: Menu,
  utils: Utils,
  url: string,
): Promise<void> {
  const filepath = normalizeFileUrl(url)
  const contextDirs = preferences.contextDirs()
  const contextDir = findContext(filepath, contextDirs)
  // TODO: create folder too
  if (!file.exists(contextDir)) {
    await exec.init(contextDir)
  }

  const tags = await exec.listTags(contextDir, filepath)
  const allTags = await exec.listAllTags(contextDir)

  menu.initFileTags(tags)
  menu.initAllTags(allTags)

  const handler = addTagHandler(core, exec, utils, menu, contextDir, filepath)
  menu.initAddTag(handler)
}

export function onFileEnded(menu: Menu) {
  menu.clear()
}

function findContext(
  filepath: string,
  contextDirs: string[],
): string {
  for (const contextDir of contextDirs) {
    if (filepath.startsWith(contextDir)) {
      return contextDir
    }
  }

  throw new Error(`Database not matched for ${filepath}`)
}

function addTagHandler(core: Core, exec: Exec, utils: Utils, menu: Menu, contextDir: string, filepath: string) {
  return async function(): Promise<void> {
    try {
      const tag = utils.askTag()
      await exec.addTag(contextDir, filepath, tag)
      core.notify(`Tag '${tag}' added`)

      const tags = await exec.listTags(contextDir, filepath)
      const allTags = await exec.listAllTags(contextDir)

      menu.initFileTags(tags)
      menu.initAllTags(allTags)
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error)
      core.notify(msg)
    }
  }
}
