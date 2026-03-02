# Football Games Host

A Node.js/Express web application for hosting and managing football games.

## Features

- View scheduled, live, and finished games
- Real-time score updates (auto-refreshes every 30 seconds)
- REST API for managing games

## Getting Started

```bash
npm install
npm start
```

The server runs on `http://localhost:3000` by default.

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/games` | List all games |
| GET | `/api/games/:id` | Get a game by ID |
| POST | `/api/games` | Create a new game |
| PUT | `/api/games/:id/score` | Update a game's score |
| PUT | `/api/games/:id/finish` | Mark a game as finished |

### Example: Create a game

```bash
curl -X POST http://localhost:3000/api/games \
  -H "Content-Type: application/json" \
  -d '{"homeTeam":"Eagles","awayTeam":"Lions","date":"2026-04-01T15:00:00Z","venue":"Eagle Stadium"}'
```

## Tests

```bash
npm test
```