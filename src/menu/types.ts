export interface Menu {
  init(): void
  clear(): void
  initFileTags(tags: string[]): void
  initAllTags(tags: string[]): void
  initAddTag(handler: () => void): void
}
