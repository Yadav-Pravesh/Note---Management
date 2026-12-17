import mysql from 'mysql2/promise'

export function createDatabasePool() {
  return mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'notes_app',
    waitForConnections: true,
    connectionLimit: 10,
    dateStrings: false,
  })
}
