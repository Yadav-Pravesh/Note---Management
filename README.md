# Notes App

```text
Note-Mgmt/
├── backend/                 Node.js + Express API
│   ├── database/            Database setup and connection config
│   ├── migrations/          Numbered SQL migrations
│   └── src/
│       ├── controllers/     HTTP handlers
│       ├── middleware/      Error handling
│       ├── repositories/    MySQL and JSON persistence
│       ├── routes/          API routes
│       ├── services/        Validation and note rules
│       └── server.js        API startup
├── notes-app/               React + Vite frontend
│   └── src/
│       ├── components/      Notes UI components
│       ├── services/        Frontend API calls
│       ├── utils/           Date formatting helpers
│       ├── App.jsx          Feature wiring
│       └── index.css        Tailwind and shared styles
└── README.md
```

Notes support create, edit, delete, search, pinning, colors, Personal/Work/Study/Ideas categories, sorting, duplicate, and JSON import/export. Shortcuts: `Ctrl+N` creates a note and `/` focuses search.

Frontend routes: `/` lists notes, `/notes/new` creates a note, `/notes/:id` edits a note, and `/settings` shows the active storage. Unknown paths show a not-found page.

New visitors register at `/register`; returning users sign in at `/login`. Notes are scoped to the signed-in account. Passwords are hashed before storage.

## Run the app

Open two VS Code terminals at `Note-Mgmt`.

Terminal 1 — backend:

```powershell
cd backend
npm run dev
```

Terminal 2 — frontend:

```powershell
cd notes-app
npm run dev
```

Open the Vite URL shown in the frontend terminal. By default, the backend stores notes in a local JSON file. MySQL setup and migration details are in `backend/README.md`.
