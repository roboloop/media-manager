import { preferenceKeys } from '../src/config/preference-keys.ts'

export function renderTemplate(text) {
  return text
    .replace('__MEDIA_MANAGER_PATH__', preferenceKeys.mediaManagerPath)
    .replace('__CONTEXT_DIRS__', preferenceKeys.contextDirs)
    .replace('__KEY_BINDING_PREFIXES__', preferenceKeys.keyBindingPrefixes)
}
