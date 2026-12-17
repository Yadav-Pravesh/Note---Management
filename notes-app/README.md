# Thoughtful Notes — frontend

This is the React + Vite frontend. The Node API lives in the separate sibling folder `../backend`.

## Start both parts

Open two terminals in VS Code.

Terminal 1 — backend API:

```powershell
cd ..\backend
npm run dev
```

Terminal 2 — frontend:

```powershell
npm run dev
```

Open the local URL Vite prints, usually `http://localhost:5173`.

The backend saves notes in `backend/data/notes.json` by default. To enable MySQL, follow `backend/README.md` and set the connection values in `backend/.env`.
