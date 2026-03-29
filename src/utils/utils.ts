import {Utils} from "./types";

export function createUtils(iinaGlobal: IINA.IINAGlobal): Utils {
  function askTag(): string {
    const tag = iinaGlobal.utils.prompt("Add new tag")
    if (typeof tag !== 'string' || tag.trim() === '') {
      throw new Error("No tag passed")
    }

    return tag.trim()
  }

  return {
    askTag,
  }
}