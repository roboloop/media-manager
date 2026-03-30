export function normalizeFileUrl(filepath: string): string {
  return filepath.replace(/^file:\/\//, '')
}
