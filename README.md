# Server-Sent Events (SSE) — Simple App

A very simple Express app that sends live messages from the server to the browser, automatically, every 2 seconds — no page refresh, no asking again.

## How it works

1. `GET /` — a small HTML page. It listens with `new EventSource('/events')`.
2. `GET /events` — the SSE endpoint. It keeps the connection open (`text/event-stream`) and sends `data: ...` messages.
3. When the browser closes the page, the server stops sending (`req.on('close')`).

## Run it

```bash
npm install   # first time only
npm start     # or: node server.js
```

## Test it

- **Browser:** open http://localhost:3000 — new time messages appear every 2 seconds.
- **Terminal** (in a new terminal):

  ```bash
  curl -N http://localhost:3000/events
  ```

Press `Ctrl+C` to stop.

## Files

- `server.js` — the whole app: the page, the SSE endpoint, and the server on port 3000.
- `package.json` — Express dependency and the `start` script.
