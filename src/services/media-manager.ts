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
    this.name = 'MediaManagerCommandError'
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
      throw new MediaManagerCommandError('Failed to init', {
        args,
        status,
        stderr,
      })
    }
  }

  async function addTag(contextDir: string, filepath: string, tag: string): Promise<void> {
    const args = ['add_tag', filepath, tag]
    const { status, stderr } = await run(args, contextDir)

    if (status !== 0) {
      throw new MediaManagerCommandError('Failed to add tag', {
        args,
        status,
        stderr,
      })
    }
  }

  async function dropTag(contextDir: string, filepath: string, tag: string): Promise<void> {
    const args = ['drop_tag', filepath, tag]
    const { status, stderr } = await run(args, contextDir)

    if (status !== 0) {
      throw new MediaManagerCommandError('Failed to drop tag', {
        args,
        status,
        stderr,
      })
    }
  }

  async function listTags(contextDir: string, filepath: string): Promise<string[]> {
    const args = ['list_tags', filepath]
    const { status, stdout, stderr } = await run(args, contextDir)

    if (status !== 0) {
      throw new MediaManagerCommandError('Failed to list tags', {
        args,
        status,
        stderr,
      })
    }

    return stdout.split(/\r?\n/).filter((tag) => tag.length > 0)
  }

  async function listAllTags(contextDir: string): Promise<string[]> {
    const args = ['list_all_tags']
    const { status, stdout, stderr } = await run(args, contextDir)

    if (status !== 0) {
      throw new MediaManagerCommandError('Failed to list all tags', {
        args,
        status,
        stderr,
      })
    }

    return stdout.split(/\r?\n/).filter((tag) => tag.length > 0)
  }

  return {
    init,
    addTag,
    dropTag,
    listTags,
    listAllTags,
  }
}

export type MediaManagerService = Awaited<ReturnType<typeof createMediaManagerService>>
