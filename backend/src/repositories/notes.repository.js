import createJsonNotesRepository from './jsonNotes.repository.js'
import createMySqlNotesRepository from './mysqlNotes.repository.js'

export default function createNotesRepository({ mode, pool }) {
  return mode === 'mysql' ? createMySqlNotesRepository(pool) : createJsonNotesRepository()
}
