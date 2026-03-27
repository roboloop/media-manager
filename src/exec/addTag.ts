import { normalizeFileUrl } from '../utils/file'

const {
  utils,
} = iina

export async function addTag(fileUrl: string, tag: string): Promise<void> {
  const filepath = normalizeFileUrl(fileUrl)
  const { status, stderr } = await utils.exec("main", [
    'add_tag', filepath, tag
  ])
  if (status !== 0) {
    throw new Error('Failed to add tag: ' + stderr)
  }
}
