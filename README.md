# MERN App (Minimal Scaffold)

This workspace contains a minimal MERN starter with a local MongoDB setup.

Quick start (PowerShell):

1. Install dependencies

```powershell
cd server; npm install
cd ../client; npm install
```

2. Ensure MongoDB is running locally (default: `mongodb://127.0.0.1:27017/mernapp`)

3. Run server and client in separate terminals

```powershell
cd server; npm run dev
# in another terminal
cd client; npm run dev

External news

The server supports fetching external news via the NewsAPI.org service if you provide an API key in `server/.env` as `NEWSAPI_KEY`.

Example `server/.env` additions:

```
NEWSAPI_KEY=your_newsapi_key_here
```

If `NEWSAPI_KEY` is set the endpoint `GET /api/external-news?category=technology` will return top headlines from NewsAPI. If it's not set the same endpoint will fall back to returning posts from the local DB (filtered by `category`).
```

Server env variables: copy `server/.env.example` to `server/.env` and set `JWT_SECRET` as needed.

If you want me to: I can add Tailwind, deploy scripts, or run `npm install` for you. Reply with preferences.
