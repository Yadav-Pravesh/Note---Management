import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createDatabasePool } from './config/database.js'
import runMigrations from './database/runMigrations.js'
import { getTokenSecret } from './config/tokenSecret.js'
import createNotesRepository from './repositories/notes.repository.js'
import createUsersRepository from './repositories/users.repository.js'

const here = dirname(fileURLToPath(import.meta.url))
const notesFile = resolve(here, '../data/notes.json')

export default async function createStorage() {
  const tokenSecret = await getTokenSecret()
  if (process.env.DB_HOST?.trim()) {
    const pool = createDatabasePool()
    try {
      await pool.query('SELECT 1')
      await runMigrations(pool)
    } catch (error) {
      await pool.end()
      throw error
    }
    const notesRepository = createNotesRepository({ mode: 'mysql', pool })
    return {
      mode: 'mysql',
      pool,
      notesRepository,
      usersRepository: createUsersRepository({ mode: 'mysql', pool, notesRepository }),
      tokenSecret,
      close: () => pool.end(),
    }
  }

  await mkdir(dirname(notesFile), { recursive: true })
  try {
    await readFile(notesFile, 'utf8')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    await writeFile(notesFile, '[]\n', 'utf8')
  }
  const notesRepository = createNotesRepository({ mode: 'local-json', pool: null })
  return {
    mode: 'local-json',
    pool: null,
    notesRepository,
    usersRepository: createUsersRepository({ mode: 'local-json', notesRepository }),
    tokenSecret,
    close: async () => {},
  }
}
