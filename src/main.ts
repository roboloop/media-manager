import {
  onFileEnded,
  onFileLoaded,
} from "./listeners/listener";
import {createRunner} from "./exec/runner";
import {createExec} from "./exec/exec";
import {createPreferences} from "./preferences/preferences";
import {createFile} from "./file/file";
import {createMenu} from "./menu/menu";
import {createUtils} from "./utils/utils";
import {createCore} from "./core/core";

async function main() {
  const {
    console: iinaConsole,
    event,
  } = iina

  const runner = await createRunner(iina)
  const exec = createExec(runner)
  const core = createCore(iina)
  const file = createFile(iina)
  const preferences = createPreferences(iina)
  const menu = createMenu(iina, preferences)
  const utils = createUtils(iina)

  event.on("iina.file-loaded", async (url) => {
    try {
      await onFileLoaded(core, exec, file, preferences, menu, utils, url)
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error)
      iinaConsole.error(`Failed to handle iina.file-loaded: ${msg}`)
    }
  })

  event.on("mpv.end-file", () => {
    onFileEnded(menu)
  })
}

main()

