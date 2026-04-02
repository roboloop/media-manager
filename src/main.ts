import {createController} from "./app/controller";
import {createIinaHost} from "./platform/iina";
import {createMediaManagerService} from "./services/media-manager";
import {createMenuService} from "./services/menu";
import {createPreferencesService} from "./services/preferences";

async function main() {
  const host = createIinaHost(iina)
  const preferences = createPreferencesService(host)
  const mediaManager = await createMediaManagerService(host, preferences)
  const menu = createMenuService(host, preferences)
  const controller = createController({
    host,
    menu,
    mediaManager,
    preferences,
  })


  host.event.on("iina.file-loaded", async (url) => {
    iina.overlay.loadFile("./dist/overlay.html")
    try {
      await controller.handleFileLoaded(url)
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error)
      host.console.error(`Failed to handle iina.file-loaded: ${msg}`)
    }
  })

  host.event.on("mpv.end-file", () => {
    try {
      controller.handleFileEnded()
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error)
      host.console.error(`Failed to handle mpv.end-file: ${msg}`)
    }
  })
}

main()
