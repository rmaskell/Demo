'use strict';

const express = require('express');
const router = express.Router();

// In-memory store for games (starter implementation)
let games = [
  {
    id: 1,
    homeTeam: 'Eagles',
    awayTeam: 'Lions',
    date: '2026-03-10T15:00:00Z',
    venue: 'Eagle Stadium',
    status: 'scheduled',
    score: { home: 0, away: 0 }
  },
  {
    id: 2,
    homeTeam: 'Bears',
    awayTeam: 'Wolves',
    date: '2026-03-12T18:00:00Z',
    venue: 'Bear Arena',
    status: 'scheduled',
    score: { home: 0, away: 0 }
  }
];
let nextId = 3;

// GET /api/games - list all games
router.get('/', (req, res) => {
  res.json(games);
});

// GET /api/games/:id - get a specific game
router.get('/:id', (req, res) => {
  const game = games.find(g => g.id === parseInt(req.params.id));
  if (!game) {
    return res.status(404).json({ error: 'Game not found' });
  }
  res.json(game);
});

// POST /api/games - create a new game
router.post('/', (req, res) => {
  const { homeTeam, awayTeam, date, venue } = req.body;
  if (!homeTeam || !awayTeam || !date || !venue) {
    return res.status(400).json({ error: 'homeTeam, awayTeam, date, and venue are required' });
  }
  const game = {
    id: nextId++,
    homeTeam,
    awayTeam,
    date,
    venue,
    status: 'scheduled',
    score: { home: 0, away: 0 }
  };
  games.push(game);
  res.status(201).json(game);
});

// PUT /api/games/:id/score - update the score of a game
router.put('/:id/score', (req, res) => {
  const game = games.find(g => g.id === parseInt(req.params.id));
  if (!game) {
    return res.status(404).json({ error: 'Game not found' });
  }
  const { home, away } = req.body;
  if (home === undefined || away === undefined) {
    return res.status(400).json({ error: 'home and away scores are required' });
  }
  game.score = { home, away };
  game.status = 'live';
  res.json(game);
});

// PUT /api/games/:id/finish - mark a game as finished
router.put('/:id/finish', (req, res) => {
  const game = games.find(g => g.id === parseInt(req.params.id));
  if (!game) {
    return res.status(404).json({ error: 'Game not found' });
  }
  game.status = 'finished';
  res.json(game);
});

module.exports = router;
