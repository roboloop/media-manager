export interface Exec {
  init(contextDir: string): Promise<void>
  addTag(contextDir: string, filepath: string, tag: string): Promise<void>
  dropTag(contextDir: string, filepath: string, tag: string): Promise<void>
  listTags(contextDir: string, filepath: string): Promise<string[]>
  listAllTags(contextDir: string): Promise<string[]>
}

export interface Runner {
  run(args: string[], cwd: string): Promise<ProcessResult>
}

export interface ProcessResult {
  status: number
  stdout: string
  stderr: string
}
