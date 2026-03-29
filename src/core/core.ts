import {Core} from "./types";

export function createCore(iinaGlobal: IINA.IINAGlobal): Core {
  function notify(message: string): void {
    iinaGlobal.console.log('before', message)
    iinaGlobal.core.osd(message)
    iinaGlobal.console.log('after', message)
  }

  return {
    notify,
  }
}