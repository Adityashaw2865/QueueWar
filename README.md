# 🎵 QueueWar

A shared music queue where everyone adds songs and votes on what plays next.

**Live demo:** https://queuewar.onrender.com

> The demo runs on a free server, so the first load can take a while.

## Features
- Create a room and share its 6-character code or a WhatsApp invite
- Join without signing up
- Search YouTube or paste a link
- Upvote songs; the queue reorders live
- Each guest can have up to 3 songs waiting in the queue
- Host controls: play, pause, skip, delete room
- Music plays on the host's device only

## Tech stack
React 19, Vite, Tailwind CSS v4, Node.js, Express, Server-Sent Events, YouTube IFrame and Data APIs.

## Run locally
Requires Node.js 20.19 or newer.

```bash
git clone https://github.com/Adityashaw2865/QueueWar.git
cd QueueWar
npm install
cp .env.example .env
npm run build
npm start
```

Open http://localhost:3000.

For development, run `npm start` and `npm run dev` in two terminals.

## Environment variables
| Name | Required | Purpose |
|---|---|---|
| `YOUTUBE_API_KEY` | For search | YouTube Data API v3 key. Pasting links works without it. |
| `PORT` | No | Server port (default 3000). |

Never commit your `.env` file.

## Deploy on Render
Create a **Web Service** from this repo:
- Build command: `npm install --include=dev && npm run build`
- Start command: `npm start`
- Add `YOUTUBE_API_KEY` under Environment

## Project structure
```
server.cjs     API, live updates, room storage
src/App.jsx    Landing page
src/Room.jsx   Lobby and room
src/data.js    Landing page text
public/        Images
```

## Limitations
- Rooms are stored in a local JSON file, so they can be lost when the host server restarts or redeploys.
- YouTube search is limited by the API's daily quota.

## Author
**Aditya Kumar Shaw**: [Portfolio](https://adityaxshaw-portfolio.vercel.app) · [GitHub](https://github.com/Adityashaw2865) · [LinkedIn](https://www.linkedin.com/in/aditya-kumar-shaw-481735326)
