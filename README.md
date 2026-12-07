# AI Greeting Generator

Enter a name and get a short, personalized greeting written by an AI model.

The project has a Next.js frontend and an Express backend that calls the OpenAI Responses API.

## How it works

```
Browser ──► Next.js (port 3001) ──► Express (port 3000) ──► OpenAI API
            /api/generator          /generator
```

The frontend sends requests to `/api/*`, which Next.js forwards to the backend. The browser never makes a cross-origin request, so the backend needs no CORS setup, and the OpenAI API key stays on the server.

## Project structure

```
greeting_generator/
├── backend/
│   ├── index.js          # Express server and OpenAI call
│   └── .env              # OPENAI_API_KEY (you create this)
└── frontend/
    ├── app/
    │   ├── page.js       # Greeting form and result
    │   ├── layout.js     # Page layout and metadata
    │   └── globals.css   # Styles
    ├── next.config.mjs   # /api/* proxy to the backend
    └── .env.local        # BACKEND_URL (optional)
```

## Prerequisites

- Node.js 22 or later
- An [OpenAI API key](https://platform.openai.com/api-keys)

## Setup

### 1. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```
OPENAI_API_KEY=your_api_key_here
```

Start the server:

```bash
npm run dev     # restarts on file changes
# or
npm start
```

The backend runs at http://localhost:3000.

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3001.

If the backend runs somewhere other than `http://localhost:3000`, set its URL in `frontend/.env.local`:

```
BACKEND_URL=http://localhost:3000
```

## API

| Method | Path         | Body                 | Response                      |
| ------ | ------------ | -------------------- | ----------------------------- |
| GET    | `/`          | none                 | `API is Working`              |
| POST   | `/generator` | `{ "name": "Asha" }` | The greeting, as plain text   |

Example:

```bash
curl -X POST http://localhost:3000/generator \
  -H "Content-Type: application/json" \
  -d '{"name": "Asha"}'
```

## Troubleshooting

| Problem | What to check |
| ------- | ------------- |
| "Could not generate a greeting" | The backend is running on port 3000. Its terminal shows the actual error. |
| Authentication error | `OPENAI_API_KEY` in `backend/.env` is set and valid. Restart the backend after changing it. |
| Model not found | Your API key has access to the model named in `backend/index.js`. |

## What you will learn

- Building a REST API with Node.js and Express
- Calling an LLM from a backend
- Keeping API keys safe with environment variables
- Creating a frontend with Next.js and React
- Managing UI state with the `useState` hook
- Sending data to the backend with `fetch`
- Connecting frontend and backend with Next.js rewrites
- Handling loading and error states
