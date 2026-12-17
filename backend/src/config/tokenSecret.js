import { randomBytes } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const secretFile = resolve(here, '../../data/.jwt-secret')

export async function getTokenSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET
  await mkdir(dirname(secretFile), { recursive: true })
  try {
    return await readFile(secretFile, 'utf8')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }

  const secret = randomBytes(48).toString('hex')
  try {
    await writeFile(secretFile, secret, { encoding: 'utf8', flag: 'wx' })
    return secret
  } catch (error) {
    if (error.code !== 'EEXIST') throw error
    return readFile(secretFile, 'utf8')
  }
}
