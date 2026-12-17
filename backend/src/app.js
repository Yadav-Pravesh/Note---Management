import express from 'express'
import cors from 'cors'
import createNotesController from './controllers/notes.controller.js'
import createAuthController from './controllers/auth.controller.js'
import createAuthenticate from './middleware/authenticate.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'
import createNotesRoutes from './routes/notes.routes.js'
import createAuthRoutes from './routes/auth.routes.js'
import createAuthService from './services/auth.service.js'
import createNotesService from './services/notes.service.js'

export default function createApp({ repository, usersRepository, storageMode, tokenSecret }) {
  const app = express()
  const notesService = createNotesService(repository)
  const notesController = createNotesController(notesService, storageMode)
  const authService = createAuthService(usersRepository, tokenSecret)
  const authController = createAuthController(authService)
  const authenticate = createAuthenticate(tokenSecret)

  app.use(cors())
  app.use(express.json({ limit: '150kb' }))
  app.use('/api/auth', createAuthRoutes(authController, authenticate))
  app.get('/api/health', notesController.health)
  app.use('/api/notes', authenticate, createNotesRoutes(notesController))
  app.use(notFound)
  app.use(errorHandler)

  return app
}
