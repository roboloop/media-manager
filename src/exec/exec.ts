import { Exec, Runner} from "./types";
import {ExecCommandError} from "./errors";

export function createExec(runner: Runner): Exec {
  async function init(contextDir: string): Promise<void> {
    const args = ['init']
    const { status, stderr } = await runner.run(args, contextDir)

    if (status !== 0) {
      throw new ExecCommandError('Failed to init', {
        args,
        status,
        stderr,
      })
    }
  }

  async function addTag(contextDir: string, filepath: string, tag: string): Promise<void> {
    const args = ['add_tag', filepath, tag]
    const { status, stderr } = await runner.run(args, contextDir)

    if (status !== 0) {
      throw new ExecCommandError('Failed to add tag', {
        args,
        status,
        stderr,
      })
    }
  }

  async function dropTag(contextDir: string, filepath: string, tag: string): Promise<void> {
    const args = ['drop_tag', filepath, tag]
    const { status, stderr } = await runner.run(args, contextDir)

    if (status !== 0) {
      throw new ExecCommandError('Failed to drop tag', {
        args,
        status,
        stderr,
      })
    }
  }

  async function listTags(contextDir: string, filepath: string): Promise<string[]> {
    const args = ['list_tags', filepath]
    const { status, stdout, stderr } = await runner.run(args, contextDir)

    if (status !== 0) {
      throw new ExecCommandError('Failed to list tags', {
        args,
        status,
        stderr,
      })
    }

    return stdout.split(/\r?\n/).filter((tag) => tag.length > 0)
  }

  async function listAllTags(contextDir: string): Promise<string[]> {
    const args = ['list_all_tags']
    const { status, stdout, stderr } = await runner.run(args, contextDir)

    if (status !== 0) {
      throw new ExecCommandError('Failed to list all tags', {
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
