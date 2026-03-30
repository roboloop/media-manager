export function createIinaHost(iinaGlobal: IINA.IINAGlobal) {
  return {
    console: iinaGlobal.console,
    event: iinaGlobal.event,
    menu: iinaGlobal.menu,
    preferences: iinaGlobal.preferences,
    notify(message: string): void {
      iinaGlobal.core.osd(message)
    },
    prompt(message: string): string | null {
      const value = iinaGlobal.utils.prompt(message)
      if (typeof value !== 'string') {
        return null
      }

      const trimmed = value.trim()
      return trimmed.length > 0 ? trimmed : null
    },
    exists(filepath: string): boolean {
      return iinaGlobal.file.exists(filepath)
    },
    async exec(command: string, args: string[], cwd?: string) {
      return await iinaGlobal.utils.exec(command, args, cwd)
    },
  }
}

export type IinaHost = ReturnType<typeof createIinaHost>
