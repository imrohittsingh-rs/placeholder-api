# AvatarPlace

Dynamic avatar placeholder REST API built with Node.js, Express, JavaScript, Zod, and Sharp. Generates deterministic SVG, PNG, and WebP profile placeholders from a person's name, explicit initials, or a seed.

## Features

- **Initial extraction:** Extracts up to two initials (`Rohit` -> `R`, `Rohit Singh` -> `RS`, `John Michael Doe` -> `JD`).
- **Three avatar styles:** `initials`, `gradient`, and `geometric`.
- **Multiple image formats:** `svg` (default), `png`, and `webp` (via Sharp).
- **Deterministic output:** SHA-256 hashing guarantees identical colors and shapes for identical inputs.
- **Input safety:** Zod query validation, strict color allowlisting, size/length bounds, XML escaping, Helmet headers, CORS, and IP-based rate limiting.
- **Caching:** Strong `ETag`, `Cache-Control`, and `304 Not Modified` support for deterministic responses.
- **Built-in web UI:** Landing page (`/`), interactive playground (`/playground`), API docs (`/docs`), OpenAPI 3.1 JSON (`/api/openapi.json`), Privacy Policy (`/privacy`), and Terms (`/terms`).

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/avatar?name=Rohit%20Singh` | Generate an avatar from a name |
| `GET` | `/api/avatar/initials?text=RS` | Generate an avatar from explicit initials |
| `GET` | `/api/avatar/random` | Generate a random avatar (defaults to `geometric`) |
| `GET` | `/health` | Health check JSON |
| `GET` | `/api/meta` | Public runtime limits and metadata |
| `GET` | `/api/openapi.json` | OpenAPI 3.1 specification |

## Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

The server starts at `http://localhost:3000`.

## Scripts

- `npm run dev`: Run with Node.js watch mode (`node --watch src/server.js`)
- `npm start`: Run the server (`node src/server.js`)
- `npm test`: Run unit and integration tests using Node's built-in test runner (`node --test tests/*.test.js`)

## Project Structure

```text
avatar-api/
├── docs/
│   └── openapi.json
├── public/
│   ├── css/styles.css
│   ├── js/
│   ├── favicon.svg
│   ├── index.html
│   ├── playground.html
│   ├── docs.html
│   ├── privacy.html
│   └── terms.html
├── src/
│   ├── config/env.js
│   ├── controllers/avatar.controller.js
│   ├── generators/
│   ├── middleware/
│   ├── routes/avatar.routes.js
│   ├── services/
│   ├── utils/
│   ├── validators/avatar.validator.js
│   ├── app.js
│   └── server.js
├── tests/
│   ├── api.test.js
│   └── unit.test.js
├── .env.example
├── render.yaml
└── package.json
```

## Deployment (Render)

A `render.yaml` Blueprint is included. Before public launch, configure:

1. Custom domain with HTTPS (`PUBLIC_BASE_URL`).
2. `GITHUB_REPO_URL` (optional; enables the GitHub navigation link when set).
3. `CONTACT_EMAIL` (displays contact email on `/privacy` and `/terms`).

## License

MIT
