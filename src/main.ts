import {exec} from './exec/exec'
import {onFileLoaded} from "./listeners/listener";

const {
  core,
  event,
} = iina


event.on("iina.file-loaded", async (url) => {
  core.osd(`Playing ${url}`)
  await onFileLoaded(url)
})

