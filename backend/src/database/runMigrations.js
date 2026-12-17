import { readdir, readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const migrationsDirectory = resolve(here, '../../migrations')

export default async function runMigrations(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name VARCHAR(255) NOT NULL PRIMARY KEY,
      applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `)

  const files = (await readdir(migrationsDirectory))
    .filter((file) => file.endsWith('.sql'))
    .sort()

  for (const file of files) {
    const [applied] = await pool.execute('SELECT name FROM schema_migrations WHERE name = ?', [file])
    if (applied.length) continue

    const sql = await readFile(resolve(migrationsDirectory, file), 'utf8')
    const statements = sql.split(';').map((statement) => statement.trim()).filter(Boolean)
    for (const statement of statements) {
      try {
        await pool.query(statement)
      } catch (error) {
        // The initial backend version added these columns before migrations existed.
        if (['ER_DUP_FIELDNAME', 'ER_DUP_KEYNAME'].includes(error.code)) continue
        throw error
      }
    }
    await pool.execute('INSERT INTO schema_migrations (name) VALUES (?)', [file])
    console.log(`Applied database migration: ${file}`)
  }
}
