# Notes backend

This is the Node/Express API for the React app in `../notes-app`.

```text
backend/
├── database/          Database setup scripts and connection config
├── migrations/        Numbered SQL migrations
└── src/
    ├── config/        MySQL connection pool
    ├── controllers/   HTTP request handlers
    ├── database/      Migration runner
    ├── middleware/    Error and 404 handlers
    ├── repositories/  MySQL and JSON persistence
    ├── routes/        API route definitions
    ├── services/      Validation and note rules
    ├── app.js         Express app setup
    ├── server.js      API startup and shutdown
    └── storage.js     Selects MySQL or JSON storage
```

## Start the API

From this folder, run:

```powershell
npm install
npm run dev
```

The API runs at `http://localhost:3001`. Without `DB_HOST` in `.env`, notes are saved in `data/notes.json`.

## MySQL setup

1. Run `database/create_database.sql` in MySQL Workbench.
2. Copy `.env.example` to `.env` and set `DB_HOST`, `DB_USER`, and `DB_PASSWORD`.
3. Start the API. It applies numbered SQL files from `migrations/` and records them in `schema_migrations`.

The migration runner creates the users table and adds name, pin, color, category, and owner fields to existing tables. Passwords are stored as bcrypt hashes; the API uses signed bearer tokens. With JSON storage, account records and a generated token secret live in ignored files under `data/`.
