import jwt from 'jsonwebtoken'
import { AppError } from '../services/notes.service.js'

export default function createAuthenticate(secret) {
  return (req, _res, next) => {
    const authorization = req.headers.authorization || ''
    const [scheme, token] = authorization.split(' ')
    if (scheme !== 'Bearer' || !token) return next(new AppError('Please sign in to continue.', 401))
    try {
      const payload = jwt.verify(token, secret)
      req.user = { id: payload.sub, email: payload.email }
      next()
    } catch {
      next(new AppError('Your session has expired. Please sign in again.', 401))
    }
  }
}
