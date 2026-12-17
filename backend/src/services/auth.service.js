import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { AppError } from './notes.service.js'

function publicUser(user) {
  return {
    id: String(user.id),
    name: user.name || '',
    email: user.email,
    created_at: user.created_at instanceof Date ? user.created_at.toISOString() : user.created_at,
  }
}

function createSession(user, secret) {
  const safeUser = publicUser(user)
  return {
    token: jwt.sign({ email: safeUser.email }, secret, { subject: safeUser.id, expiresIn: '7d' }),
    user: safeUser,
  }
}

export default function createAuthService(repository, secret) {
  return {
    async register(values) {
      const name = typeof values?.name === 'string' ? values.name.trim() : ''
      const email = typeof values?.email === 'string' ? values.email.trim().toLowerCase() : ''
      const password = typeof values?.password === 'string' ? values.password : ''
      if (!name || name.length > 100) throw new AppError('Enter your name (up to 100 characters).', 400)
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
        throw new AppError('Enter a valid email address.', 400)
      }
      if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
        throw new AppError('Password must be at least 8 characters and no more than 72 bytes.', 400)
      }
      if (await repository.findByEmail(email)) throw new AppError('An account with this email already exists.', 409)

      let user
      try {
        user = await repository.create({ name, email, password_hash: await bcrypt.hash(password, 12) })
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') throw new AppError('An account with this email already exists.', 409)
        throw error
      }
      await repository.claimLegacyNotes(user.id)
      return createSession(user, secret)
    },

    async login(values) {
      const email = typeof values?.email === 'string' ? values.email.trim().toLowerCase() : ''
      const password = typeof values?.password === 'string' ? values.password : ''
      const user = await repository.findByEmail(email)
      if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        throw new AppError('Email or password is incorrect.', 401)
      }
      return createSession(user, secret)
    },

    async currentUser(id) {
      const user = await repository.findById(id)
      if (!user) throw new AppError('Account not found.', 401)
      return publicUser(user)
    },

    async updateProfile(id, values) {
      const name = typeof values?.name === 'string' ? values.name.trim() : ''
      const email = typeof values?.email === 'string' ? values.email.trim().toLowerCase() : ''
      if (!name || name.length > 100) throw new AppError('Enter your name (up to 100 characters).', 400)
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
        throw new AppError('Enter a valid email address.', 400)
      }
      try {
        const user = await repository.updateProfile(id, { name, email })
        if (!user) throw new AppError('Account not found.', 404)
        return publicUser(user)
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') throw new AppError('An account with this email already exists.', 409)
        throw error
      }
    },
  }
}
