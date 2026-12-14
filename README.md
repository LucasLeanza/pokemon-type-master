# Pokémon Type Master

A full-stack MERN dashboard for learning Pokémon type matchups. Search any of the 1,025 Pokémon and see, at a glance, what hits it for ×4, what it shrugs off, its base stats and its full evolution chain.

**[Live demo](https://pokemontypemaster.vercel.app)** · **[API](https://pokemon-learning-app-lucas.onrender.com)**

> The interface is in Spanish. The API is hosted on a free Render instance, so the very first request after a period of inactivity can take up to a minute.

![Dashboard in dark mode](docs/screenshots/dashboard-dark.png)

<table>
  <tr>
    <td><img src="docs/screenshots/dashboard-light.png" alt="Dashboard in light mode"></td>
    <td><img src="docs/screenshots/mobile.png" alt="Mobile layout" width="260"></td>
  </tr>
</table>

## Features

- **Real damage multipliers.** Type effectiveness is grouped into ×4, ×2, ×½, ×¼ and ×0, so dual-type interactions are visible (Charizard takes ×4 from Rock and ×¼ from Grass, not just "weak" and "resistant").
- **Autocomplete search** with debouncing, full keyboard support (arrow keys, Enter, Escape) and a global `Ctrl K` shortcut. Built on the WAI-ARIA combobox pattern.
- **Base stats as comparable bars**, scaled to the maximum possible value (255), with the highest stat highlighted in the Pokémon's type color.
- **Evolution chains**, including branching ones like Eevee's, with clickable stages to jump between Pokémon.
- **Light and dark themes** that follow the system preference, persist between visits and load without a flash of the wrong theme.
- **Responsive dashboard** that goes from three columns on desktop to a single column on mobile.
- **Shiny sprite toggle** for every Pokémon.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite 7, Axios, plain CSS with custom properties |
| Backend | Node.js, Express 5, Mongoose 9 |
| Database | MongoDB Atlas |
| Data source | [PokéAPI](https://pokeapi.co), imported once with a seed script |
| Hosting | Vercel (frontend), Render (API) |

## How it works

```
PokéAPI ──(seed script, run once)──▶ MongoDB Atlas ◀── Express API (Render) ◀── React app (Vercel)
```

The app never calls PokéAPI at runtime. A seed script fetches every Pokémon once, computes its type relations and evolution chain, and stores the result in MongoDB. The API then serves everything from the database, which keeps responses fast and independent of a third-party service.

### Design decisions

- **Derived data is computed, not stored.** Damage multipliers depend only on a Pokémon's types, so the API computes them on each request instead of storing them. Fixing a mistake in the type chart takes effect immediately, with no need to re-seed 1,025 documents.
- **Business logic lives in the backend.** The API returns matchups already grouped and ordered by multiplier, so the frontend only renders them and any other client could reuse the same endpoint.
- **A small design system instead of a UI library.** All colors, fonts, spacing and radii are CSS custom properties defined in one file (`frontend/src/styles/tokens.css`). Switching themes only changes a `data-theme` attribute on `<html>`; every component follows automatically.
- **Backwards-compatible API changes.** New fields are added without removing or renaming existing ones, so the frontend and backend can be deployed independently.

## API

Base URL: `https://pokemon-learning-app-lucas.onrender.com`

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/pokemon/search?query=char` | Autocomplete suggestions by name |
| GET | `/api/pokemon/:name` | Full details, including `defensiveMatchups` |
| GET | `/api/pokemon/type/:type` | All Pokémon of a given type |
| GET | `/api/pokemon?page=1&limit=20` | Paginated list |
| GET | `/api/pokemon/random` | A random Pokémon |
| GET | `/health` | Health check, including a database ping |

Example: `GET /api/pokemon/charizard` returns, among other fields:

```json
"defensiveMatchups": [
  { "multiplier": 4, "types": ["rock"] },
  { "multiplier": 2, "types": ["water", "electric"] },
  { "multiplier": 0.5, "types": ["fire", "fighting", "steel", "fairy"] },
  { "multiplier": 0.25, "types": ["grass", "bug"] },
  { "multiplier": 0, "types": ["ground"] }
]
```

## Running locally

**Requirements:** Node.js 20 or later and a MongoDB database (a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster works).

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # then fill in MONGODB_URI
npm run seed           # imports all Pokémon from PokéAPI (takes a while)
npm run dev            # http://localhost:5000
```

Other scripts: `npm run test:db` checks the database connection, and `npm run migrate` copies an existing local database to another one (for example, to Atlas).

### 2. Frontend

```bash
cd frontend
npm install
npm run dev            # http://localhost:5173
```

In development, Vite proxies `/api` requests to `http://localhost:5000`, so no extra configuration is needed.

### Environment variables

| Variable | Where | Description |
| --- | --- | --- |
| `MONGODB_URI` | backend | MongoDB connection string |
| `FRONTEND_URL` | backend | Allowed CORS origins, comma-separated |
| `PORT` | backend | Optional, defaults to 5000 |
| `VITE_API_URL` | frontend | API base URL used in production builds |

## Project structure

```
├── backend
│   ├── controllers/     # Request handlers
│   ├── models/          # Mongoose schema
│   ├── routes/          # Express routes
│   ├── scripts/         # Seed and migration scripts
│   ├── utils/           # Type chart, multipliers, evolution chains
│   └── server.js
└── frontend
    └── src
        ├── components/  # React components, each with its own CSS file
        ├── contexts/    # Theme context and provider
        ├── hooks/       # useTheme
        ├── services/    # API client
        ├── styles/      # Design tokens
        └── utils/       # Type colors and labels, formatting helpers
```

## Roadmap

- [ ] Offensive view: which types each of the Pokémon's own types hits for ×2
- [ ] Compare two Pokémon side by side
- [ ] Type calculator for any one- or two-type combination

## Credits

Pokémon data comes from [PokéAPI](https://pokeapi.co). Pokémon and all related names are trademarks of Nintendo, Game Freak and The Pokémon Company. This is a non-commercial learning project.

## Author

**Lucas Leanza**, full-stack developer focused on the backend.

[GitHub](https://github.com/LucasLeanza) · [LinkedIn](https://www.linkedin.com/in/lucas-leanza)
