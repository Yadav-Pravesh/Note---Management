import createJsonUsersRepository from './jsonUsers.repository.js'
import createMySqlUsersRepository from './mysqlUsers.repository.js'

export default function createUsersRepository({ mode, pool, notesRepository }) {
  return mode === 'mysql'
    ? createMySqlUsersRepository(pool, notesRepository)
    : createJsonUsersRepository(notesRepository)
}
