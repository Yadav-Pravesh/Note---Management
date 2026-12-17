import { AppError } from '../services/notes.service.js'

export function notFound(_req, res) {
  res.status(404).json({ error: 'API route not found.' })
}

export function errorHandler(error, _req, res, next) {
  if (res.headersSent) return next(error)
  const status = error.type === 'entity.parse.failed' ? 400 : (error instanceof AppError ? error.statusCode : 500)
  // Missing notes and other expected client errors are returned to the caller,
  // but should not flood the development server console with stack traces.
  if (status >= 500) console.error(error)
  const message = status === 400 && error.type === 'entity.parse.failed'
    ? 'The request body is not valid JSON.'
    : error.message || 'Something went wrong. Please try again.'
  res.status(status).json({ error: message })
}
