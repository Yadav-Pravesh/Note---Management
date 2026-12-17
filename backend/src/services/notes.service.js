const allowedColors = new Set(['yellow', 'blue', 'pink', 'green', 'purple', 'orange'])
const allowedCategories = new Set(['personal', 'work', 'study', 'ideas'])

export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message)
    this.statusCode = statusCode
  }
}

function validate(values) {
  const title = typeof values?.title === 'string' ? values.title.trim() : ''
  const content = typeof values?.content === 'string' ? values.content.trim() : ''
  const color = values?.color || 'yellow'
  const category = values?.category || 'personal'

  if (!title) throw new AppError('Please add a title for your note.', 400)
  if (title.length > 180) throw new AppError('Title must be 180 characters or fewer.', 400)
  if (content.length > 100_000) throw new AppError('Note content is too long.', 400)
  if (!allowedColors.has(color)) throw new AppError('Choose a valid note color.', 400)
  if (!allowedCategories.has(category)) throw new AppError('Choose a valid note category.', 400)

  return { title, content, color, category, is_pinned: values?.is_pinned === true }
}

export default function createNotesService(repository) {
  return {
    list: (userId) => repository.list(userId),
    async findById(id, userId) {
      const note = await repository.findById(id, userId)
      if (!note) throw new AppError('That note could not be found.', 404)
      return note
    },
    create: (userId, values) => repository.create({ ...validate(values), user_id: userId }),
    async update(id, userId, values) {
      const note = await repository.update(id, userId, validate(values))
      if (!note) throw new AppError('That note could not be found.', 404)
      return note
    },
    async delete(id, userId) {
      const deleted = await repository.delete(id, userId)
      if (!deleted) throw new AppError('That note could not be found.', 404)
    },
  }
}
