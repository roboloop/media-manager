export function normalizeFileUrl(filepath: string): string {
  return filepath.replace(/^file:\/\//, '')
}

export function extractDirname(filepath: string): string {
  return filepath.substring(0, filepath.lastIndexOf('/')) || '/'
}
