import 'dotenv/config'
import createApp from './app.js'
import createStorage from './storage.js'

const port = Number(process.env.PORT || 3001)

try {
  const storage = await createStorage()
  const app = createApp({
    repository: storage.notesRepository,
    usersRepository: storage.usersRepository,
    storageMode: storage.mode,
    tokenSecret: storage.tokenSecret,
  })
  const server = app.listen(port, () => {
    console.log(`Notes API ready at http://localhost:${port} (storage: ${storage.mode})`)
  })

  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => {
      server.close(async () => {
        await storage.close()
        process.exit(0)
      })
    })
  }
} catch (error) {
  console.error('Could not start the notes API:', error.message)
  process.exitCode = 1
}
