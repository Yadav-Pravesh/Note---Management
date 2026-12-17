import { randomUUID } from 'node:crypto'

export default function createMySqlUsersRepository(pool, notesRepository) {
  return {
    async findByEmail(email) {
      const [rows] = await pool.execute('SELECT id, name, email, password_hash, created_at FROM users WHERE email = ?', [email])
      return rows[0] || null
    },
    async findById(id) {
      const [rows] = await pool.execute('SELECT id, name, email, password_hash, created_at FROM users WHERE id = ?', [id])
      return rows[0] || null
    },
    async updateProfile(id, values) {
      await pool.execute('UPDATE users SET name = ?, email = ? WHERE id = ?', [values.name, values.email, id])
      const [rows] = await pool.execute('SELECT id, name, email, password_hash, created_at FROM users WHERE id = ?', [id])
      return rows[0] || null
    },
    async create(values) {
      const id = randomUUID()
      await pool.execute('INSERT INTO users (id, name, email, password_hash) VALUES (?, ?, ?, ?)', [id, values.name, values.email, values.password_hash])
      return { id, ...values, created_at: new Date().toISOString() }
    },
    claimLegacyNotes(userId) {
      return notesRepository.claimUnowned(userId)
    },
  }
}
