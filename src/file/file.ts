import {File} from "./types";

export function createFile(iinaGlobal: IINA.IINAGlobal): File {
  function exists(filepath: string): boolean {
    return iinaGlobal.file.exists(filepath)
  }

  return {
    exists,
  }
}