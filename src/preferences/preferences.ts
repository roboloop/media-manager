import { preferenceKeys } from '../config/preference-keys'
import {Preferences} from "./types";

export function createPreferences(iinaGlobal: IINA.IINAGlobal): Preferences {
  function mediaManagerPath(): string {
    const path = iinaGlobal.preferences.get(preferenceKeys.mediaManagerPath)
    if (typeof path !== 'string' || path === '') {
      throw new Error("Media manager path is not set")
    }
    return path.trim()
  }

  function contextDirs(): string[] {
    const rawPaths = iinaGlobal.preferences.get(preferenceKeys.contextDirs)
    if (typeof rawPaths !== 'string' || rawPaths === '') {
      throw new Error("Databases paths are not set")
    }

    const paths = rawPaths
      .split(';')
      .map((path: string) => path.trim())
      .filter((path) => path.length > 0)

    if (paths.length === 0) {
      throw new Error("Databases paths are not set")
    }

    return paths
  }

  function keyBindingPrefixes(): string[] {
    const rawKeyBindingPrefixes = iinaGlobal.preferences.get(preferenceKeys.keyBindingPrefixes)
    if (typeof rawKeyBindingPrefixes !== 'string' || rawKeyBindingPrefixes.trim() === '') {
      return []
    }

    return rawKeyBindingPrefixes
      .split(';')
      .map((path: string) => path.trim())
      .filter((path) => path.length > 0)
  }


  return {
    mediaManagerPath,
    contextDirs,
    keyBindingPrefixes,
  }
}
