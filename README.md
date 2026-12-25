# The Human Journey — History for Teens

A journey through 12 eras, from the Big Bang to the connected planet, plus
civilization profiles and theme trails (inventions, law, religion, mass
communication, mass transport, power and its cost).

> Note: the template at `~/workspace/religion` was not present in this
> workspace when this app was created, so it uses a clean conventional
> React (Vite) + PHP API layout. Point me at the religion template and the
> structure/styling can be aligned to it.

## Layout

```
history/
├── frontend/            React app (Vite)
│   ├── public/images/   era & civilization pictures (Wikimedia Commons, see CREDITS.md)
│   └── src/
│       ├── App.jsx      journey timeline, civilizations, theme trails
│       ├── api.js       API client (VITE_API_BASE, defaults to same-origin /api)
│       └── components/Icon.jsx
└── backend/             PHP API (no dependencies)
    ├── public/index.php router + endpoints
    ├── src/DataStore.php
    └── data/            eras.json, civilizations.json, trails.json  ← edit content here
```

## Run it

Terminal 1 — PHP API on port 8000:

```sh
php -S localhost:8000 -t backend/public backend/public/index.php
```

Terminal 2 — React dev server on port 5173 (proxies `/api` to PHP):

```sh
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

Production build: `cd frontend && npm run build` → `frontend/dist/`.
Serve `dist/` from any static host and point `VITE_API_BASE` at the PHP API
origin if it lives elsewhere; under Apache, `backend/public/.htaccess`
routes API requests to `index.php`.

## API

| Endpoint | Returns |
|---|---|
| `GET /api/health` | status + endpoint list |
| `GET /api/journey` | eras + civilizations + trails in one call |
| `GET /api/eras` | all 12 eras |
| `GET /api/eras/{slug}` | one era with its chapter sections |
| `GET /api/civilizations?region=Asia` | civilization profiles, optional region filter |
| `GET /api/trails` | theme trails |
| `GET /api/search?q=wheel` | matches across eras, civilizations, trails |

All responses are JSON: `{ "data": ... }` or `{ "error": "..." }`.

## Building out the detail

Content lives in `backend/data/*.json` — no code changes needed to deepen an
era. Each era already has the chapter template: story, how people lived,
power & law, beliefs, key inventions, turning point, the dark side, why it
still matters, and a debate question.
