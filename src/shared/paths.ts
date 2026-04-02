export function normalizeFileUrl(filepath: string): string {
  return decodeURIComponent(filepath).replace(/^file:\/\//, '')
}
