function normalize(note) {
  return {
    ...note,
    id: String(note.id),
    is_pinned: Boolean(note.is_pinned),
    color: note.color || 'yellow',
    category: note.category || 'personal',
    user_id: note.user_id ? String(note.user_id) : null,
    created_at: note.created_at instanceof Date ? note.created_at.toISOString() : note.created_at,
    updated_at: note.updated_at instanceof Date ? note.updated_at.toISOString() : note.updated_at,
  }
}

const columns = 'id, title, content, is_pinned, color, category, user_id, created_at, updated_at'

export default function createMySqlNotesRepository(pool) {
  return {
    async list(userId) {
      const [rows] = await pool.execute(`SELECT ${columns} FROM notes WHERE user_id = ? ORDER BY is_pinned DESC, updated_at DESC`, [userId])
      return rows.map(normalize)
    },

    async findById(id, userId) {
      const [rows] = await pool.execute(`SELECT ${columns} FROM notes WHERE id = ? AND user_id = ?`, [id, userId])
      return rows[0] ? normalize(rows[0]) : null
    },

    async create(values) {
      const [result] = await pool.execute(
        'INSERT INTO notes (title, content, is_pinned, color, category, user_id) VALUES (?, ?, ?, ?, ?, ?)',
        [values.title, values.content, values.is_pinned, values.color, values.category, values.user_id],
      )
      return this.findById(result.insertId, values.user_id)
    },

    async update(id, userId, values) {
      await pool.execute(
        'UPDATE notes SET title = ?, content = ?, is_pinned = ?, color = ?, category = ? WHERE id = ? AND user_id = ?',
        [values.title, values.content, values.is_pinned, values.color, values.category, id, userId],
      )
      return this.findById(id, userId)
    },

    async delete(id, userId) {
      const [result] = await pool.execute('DELETE FROM notes WHERE id = ? AND user_id = ?', [id, userId])
      return result.affectedRows > 0
    },

    async claimUnowned(userId) {
      await pool.execute('UPDATE notes SET user_id = ? WHERE user_id IS NULL', [userId])
    },
  }
}
