import { IinaHost } from '../platform/iina'
import { PreferencesService } from './preferences'

export class MediaManagerCommandError extends Error {
  readonly args: string[]
  readonly status: number
  readonly stderr: string

  constructor(
    message: string,
    options: {
      args: string[]
      status: number
      stderr: string
    },
  ) {
    super(message)
    this.args = options.args
    this.status = options.status
    this.stderr = options.stderr
  }
}

export async function createMediaManagerService(host: IinaHost, preferences: PreferencesService) {
  const executablePath = preferences.mediaManagerPath()
  const testPath = '/bin/test'

  if (!host.exists(testPath)) {
    throw new Error(`${testPath} not found`)
  }

  const { status } = await host.exec(testPath, ['-x', executablePath])
  if (status !== 0) {
    throw new Error(`Media manager ${executablePath} is not executable`)
  }

  async function run(args: string[], cwd: string) {
    return await host.exec(executablePath, args, cwd)
  }

  async function init(contextDir: string): Promise<void> {
    const args = ['init']
    const { status, stderr } = await run(args, contextDir)

    if (status !== 0) {
      throw new MediaManagerCommandError('Failed to init', { args, status, stderr })
    }
  }

  async function syncFile(contextDir: string, filepath: string): Promise<void> {
    const args = ['sync_file', filepath]
    const { status, stderr } = await run(args, contextDir)

    if (status !== 0) {
      throw new MediaManagerCommandError('Failed to sync file', { args, status, stderr })
    }
  }

  async function isSynced(contextDir: string, filepath: string): Promise<boolean> {
    const args = ['is_synced', filepath]
    const { status } = await run(args, contextDir)

    return status === 0
  }

  async function listTags(contextDir: string): Promise<string[]> {
    const args = ['list_tags']
    const { status, stdout, stderr } = await run(args, contextDir)

    if (status !== 0) {
      throw new MediaManagerCommandError('Failed to list tags', { args, status, stderr })
    }

    return stdout.split(/\r?\n/).filter((tag) => tag.length > 0)
  }

  async function createTag(contextDir: string, tag: string): Promise<void> {
    const args = ['create_tag', tag]
    const { status, stderr } = await run(args, contextDir)

    if (status !== 0) {
      throw new MediaManagerCommandError('Failed to create tag', { args, status, stderr })
    }
  }

  async function deleteTag(contextDir: string, tag: string): Promise<void> {
    const args = ['delete_tag', tag]
    const { status, stderr } = await run(args, contextDir)

    if (status !== 0) {
      throw new MediaManagerCommandError('Failed to delete tag', { args, status, stderr })
    }
  }

  async function fileTags(contextDir: string, filepath: string): Promise<string[]> {
    const args = ['file_tags', filepath]
    const { status, stdout, stderr } = await run(args, contextDir)

    if (status !== 0) {
      throw new MediaManagerCommandError('Failed to list file tags', { args, status, stderr })
    }

    return stdout.split(/\r?\n/).filter((tag) => tag.length > 0)
  }

  async function assignTag(contextDir: string, filepath: string, tag: string): Promise<void> {
    const args = ['assign_tag', filepath, tag]
    const { status, stderr } = await run(args, contextDir)

    if (status !== 0) {
      throw new MediaManagerCommandError('Failed to assign tag', { args, status, stderr })
    }
  }

  async function revokeTag(contextDir: string, filepath: string, tag: string): Promise<void> {
    const args = ['revoke_tag', filepath, tag]
    const { status, stderr } = await run(args, contextDir)

    if (status !== 0) {
      throw new MediaManagerCommandError('Failed to revoke tag', { args, status, stderr })
    }
  }

  return {
    init,
    syncFile,
    isSynced,

    listTags,
    createTag,
    deleteTag,

    fileTags,
    assignTag,
    revokeTag,
  }
}

export type MediaManagerService = Awaited<ReturnType<typeof createMediaManagerService>>
