import { normalizeFileUrl } from '../utils/file'

const {
  utils,
} = iina

export async function listTag(fileUrl: string): Promise<string[]> {
  const filepath = normalizeFileUrl(fileUrl)
  const { status, stdout, stderr } = await utils.exec("main", [
    'list_tags', filepath
  ])
  if (status !== 0) {
    throw new Error('Failed to list tags: ' + stderr)
  }

  return stdout.split('\n')
}
