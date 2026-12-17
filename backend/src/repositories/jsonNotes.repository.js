import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const dataFile = resolve(here, '../../data/notes.json')
let writeQueue = Promise.resolve()

async function readNotes() {
  try {
    return JSON.parse(await readFile(dataFile, 'utf8'))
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

async function saveNotes(notes) {
  await mkdir(dirname(dataFile), { recursive: true })
  const temporaryFile = `${dataFile}.tmp`
  await writeFile(temporaryFile, JSON.stringify(notes, null, 2), 'utf8')
  await rename(temporaryFile, dataFile)
}

function normalize(note) {
  return { ...note, is_pinned: Boolean(note.is_pinned), color: note.color || 'yellow', category: note.category || 'personal' }
}

export default function createJsonNotesRepository() {
  return {
    async list(userId) {
      await writeQueue
      return (await readNotes())
        .filter((note) => note.user_id === userId)
        .map(normalize)
        .sort((a, b) => Number(b.is_pinned) - Number(a.is_pinned) || b.updated_at.localeCompare(a.updated_at))
    },

    async findById(id, userId) {
      await writeQueue
      const note = (await readNotes()).find((item) => item.id === id && item.user_id === userId)
      return note ? normalize(note) : null
    },

    create(values) {
      return serializeWrite(async () => {
        const notes = await readNotes()
        const now = new Date().toISOString()
        const note = { id: randomUUID(), ...values, user_id: values.user_id, created_at: now, updated_at: now }
        notes.unshift(note)
        await saveNotes(notes)
        return note
      })
    },

    update(id, userId, values) {
      return serializeWrite(async () => {
        const notes = await readNotes()
        const index = notes.findIndex((item) => item.id === id && item.user_id === userId)
        if (index < 0) return null
        notes[index] = { ...normalize(notes[index]), ...values, updated_at: new Date().toISOString() }
        await saveNotes(notes)
        return notes[index]
      })
    },

    delete(id, userId) {
      return serializeWrite(async () => {
        const notes = await readNotes()
        const remaining = notes.filter((item) => item.id !== id || item.user_id !== userId)
        if (remaining.length === notes.length) return false
        await saveNotes(remaining)
        return true
      })
    },

    claimUnowned(userId) {
      return serializeWrite(async () => {
        const notes = await readNotes()
        const claimed = notes.map((note) => note.user_id ? note : { ...note, user_id: userId })
        await saveNotes(claimed)
      })
    },
  }
}
