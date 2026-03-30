import { preferenceKeys } from '../config/preference-keys'
import { IinaHost } from '../platform/iina'

export function createPreferencesService(host: IinaHost) {
  function mediaManagerPath(): string {
    const path = host.preferences.get(preferenceKeys.mediaManagerPath)
    if (typeof path !== 'string' || path.trim() === '') {
      throw new Error("Media manager path is not set")
    }

    return path.trim()
  }

  function contextDirs(): string[] {
    const rawPaths = host.preferences.get(preferenceKeys.contextDirs)
    if (typeof rawPaths !== 'string' || rawPaths.trim() === '') {
      throw new Error("Databases paths are not set")
    }

    const paths = rawPaths
      .split(';')
      .map((path) => path.trim())
      .filter((path) => path.length > 0)

    if (paths.length === 0) {
      throw new Error("Databases paths are not set")
    }

    return paths
  }

  function keyBindingPrefixes(): string[] {
    const rawKeyBindingPrefixes = host.preferences.get(preferenceKeys.keyBindingPrefixes)
    if (typeof rawKeyBindingPrefixes !== 'string' || rawKeyBindingPrefixes.trim() === '') {
      return []
    }

    return rawKeyBindingPrefixes
      .split(';')
      .map((path) => path.trim())
      .filter((path) => path.length > 0)
  }

  return {
    mediaManagerPath,
    contextDirs,
    keyBindingPrefixes,
  }
}

export type PreferencesService = ReturnType<typeof createPreferencesService>
