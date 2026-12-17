import { randomUUID } from 'node:crypto'
import { readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const usersFile = resolve(here, '../../data/users.json')
let writeQueue = Promise.resolve()

async function readUsers() {
  try {
    return JSON.parse(await readFile(usersFile, 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return []
    throw error
  }
}

function serializeWrite(action) {
  const pending = writeQueue.then(action)
  writeQueue = pending.catch(() => {})
  return pending
}

export default function createJsonUsersRepository(notesRepository) {
  return {
    async findByEmail(email) {
      await writeQueue
      return (await readUsers()).find((user) => user.email === email) || null
    },
    async findById(id) {
      await writeQueue
      return (await readUsers()).find((user) => user.id === id) || null
    },
    updateProfile(id, values) {
      return serializeWrite(async () => {
        const users = await readUsers()
        if (users.some((user) => user.id !== id && user.email === values.email)) {
          const error = new Error('An account with this email already exists.')
          error.code = 'ER_DUP_ENTRY'
          throw error
        }
        const index = users.findIndex((user) => user.id === id)
        if (index < 0) return null
        users[index] = { ...users[index], ...values }
        await writeFile(`${usersFile}.tmp`, JSON.stringify(users, null, 2), 'utf8')
        await rename(`${usersFile}.tmp`, usersFile)
        return users[index]
      })
    },
    create(values) {
      return serializeWrite(async () => {
        const users = await readUsers()
        if (users.some((user) => user.email === values.email)) {
          const error = new Error('An account with this email already exists.')
          error.code = 'ER_DUP_ENTRY'
          throw error
        }
        const user = { id: randomUUID(), name: values.name, ...values, created_at: new Date().toISOString() }
        users.push(user)
        await writeFile(`${usersFile}.tmp`, JSON.stringify(users, null, 2), 'utf8')
        await rename(`${usersFile}.tmp`, usersFile)
        return user
      })
    },
    claimLegacyNotes(userId) {
      return notesRepository.claimUnowned(userId)
    },
  }
}
