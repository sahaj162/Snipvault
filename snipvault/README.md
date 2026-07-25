# SnipVault

A full-stack code snippet manager. Snippets and collections persist in a
cloud-hosted Postgres database (via Prisma) — restarting the server no
longer resets your data, and your data isn't tied to one machine either.

## Stack

- **Backend:** Node.js, Express, Prisma ORM, PostgreSQL (hosted on [Neon](https://neon.tech))
- **Frontend:** React (Vite), Tailwind CSS
- **Syntax highlighting:** Prism.js

## Project structure

```
snipvault/
├── server/                 # Express API
│   ├── server.js           # App entry point
│   ├── db.js               # Shared Prisma client
│   ├── constants.js        # LANGUAGES list
│   ├── prisma/
│   │   ├── schema.prisma   # Snippet + Collection models
│   │   ├── seed.js         # Seeds 2 collections + 3 example snippets
│   │   └── migrations/     # Created by db:migrate
│   ├── routes/
│   │   ├── snippets.js
│   │   └── collections.js
│   └── .env                # PORT, DATABASE_URL (gitignored)
└── client/                 # React (Vite) frontend
    └── src/
        ├── App.jsx
        ├── api.js           # fetch wrapper for the API
        ├── hooks/           # useSnippets, useCollections
        └── components/      # Header, Sidebar, SnippetCard, modals, etc.
```

## Getting started

### 1. Create a free Postgres database on Neon

1. Go to [neon.tech](https://neon.tech) and sign up (free tier, no card required)
2. Create a new project — name it whatever you like, e.g. `snipvault`
3. On the project dashboard, copy the **connection string** it gives you.
   It looks like:
   ```
   postgresql://user:password@ep-something-123456.us-east-2.aws.neon.tech/snipvault?sslmode=require
   ```
4. Paste it into `server/.env` as `DATABASE_URL`:
   ```
   PORT=4000
   DATABASE_URL="postgresql://user:password@ep-something-123456.us-east-2.aws.neon.tech/snipvault?sslmode=require"
   ```

### 2. Run the servers

You'll run two dev servers: the API and the Vite frontend. Open two terminals.

**Terminal 1 — backend (http://localhost:4000)**

```bash
cd server
npm install
npm run db:migrate   # creates the tables on your Neon database (first time only)
npm run db:seed      # adds the 2 example collections + 3 snippets (optional)
npm run dev
```

`db:migrate` will prompt you to name the migration on first run — the
default `init` name (already set) is fine, just press enter.

**Terminal 2 — frontend (http://localhost:5173)**

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. The Vite dev server proxies
`/api/*` requests to the backend, so no extra configuration is needed.

The backend's port is configured in `server/.env` (`PORT=4000`) — change it
there if you need a different port. If you change it, also update the proxy
target in `client/vite.config.js`.

### Inspecting the database

Prisma ships a GUI for browsing your data — works against Neon too, no
separate download needed:

```bash
cd server
npm run db:studio
```

Opens at `http://localhost:5555` — lets you view/edit rows directly.

## Features

- **Snippets CRUD** — create, edit, and delete snippets with a title,
  description, code body, language, and tags.
- **Syntax highlighting** — snippet cards and the editor's live preview are
  highlighted with Prism.js based on the selected language.
- **Search & filter** — full-text search across title/description/code, plus
  filters by language, tag, collection, and starred status. Filters combine.
- **Favorites** — star or unstar any snippet from its card.
- **Copy to clipboard** — one click on every snippet card.
- **Collections** — create named groups and assign snippets to them. Deleting
  a collection unassigns its snippets rather than deleting them.
- **Home page** — a landing screen with a footer linking to GitHub/LinkedIn;
  click the logo from the dashboard to get back to it.
- **Light/dark theme** — toggle in the header (and on the home page), persisted
  in `localStorage`.
- **Syntax-issue indicator** — flags likely syntax problems as you type in the
  editor, and on saved snippet cards. JSON and JavaScript get real parse-error
  messages; other languages get a bracket/quote-balance check. This is a
  heuristic, not a full compiler for every language — it won't catch every
  mistake, and it doesn't block saving.

## API reference

All routes are prefixed with `/api`.

| Method | Route                        | Description                                   |
|--------|------------------------------|------------------------------------------------|
| GET    | `/snippets`                  | List snippets. Query: `search`, `language`, `tag`, `collectionId`, `starred` |
| GET    | `/snippets/:id`               | Get one snippet                                |
| POST   | `/snippets`                   | Create a snippet (`title` and `code` required) |
| PUT    | `/snippets/:id`               | Update a snippet                               |
| DELETE | `/snippets/:id`               | Delete a snippet                               |
| POST   | `/snippets/:id/star`          | Star a snippet                                 |
| DELETE | `/snippets/:id/star`          | Unstar a snippet                               |
| GET    | `/collections`                | List collections (with snippet counts)         |
| POST   | `/collections`                | Create a collection (`name` required)          |
| PUT    | `/collections/:id`             | Rename/update a collection                     |
| DELETE | `/collections/:id`             | Delete a collection                            |
| GET    | `/languages`                  | List of supported language values              |
| GET    | `/health`                     | Health check                                   |

## Notes

- Data **is persisted** — stored in your Neon Postgres database, not in
  memory. Restarting the server (or your machine) doesn't lose anything.
- Input validation is basic: `title` and `code` are required on create; the
  server returns `400` with an `errors` array when validation fails.
