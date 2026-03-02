'use strict';

const request = require('supertest');
const app = require('../server');

describe('GET /api/games', () => {
  it('returns a list of games', async () => {
    const res = await request(app).get('/api/games');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});

describe('GET /api/games/:id', () => {
  it('returns a game by id', async () => {
    const res = await request(app).get('/api/games/1');
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(1);
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).get('/api/games/9999');
    expect(res.status).toBe(404);
  });
});

describe('POST /api/games', () => {
  it('creates a new game', async () => {
    const res = await request(app).post('/api/games').send({
      homeTeam: 'Tigers',
      awayTeam: 'Sharks',
      date: '2026-04-01T12:00:00Z',
      venue: 'Tiger Park'
    });
    expect(res.status).toBe(201);
    expect(res.body.homeTeam).toBe('Tigers');
    expect(res.body.status).toBe('scheduled');
  });

  it('returns 400 when fields are missing', async () => {
    const res = await request(app).post('/api/games').send({ homeTeam: 'Tigers' });
    expect(res.status).toBe(400);
  });
});

describe('PUT /api/games/:id/score', () => {
  it('updates the score of an existing game', async () => {
    const res = await request(app).put('/api/games/1/score').send({ home: 2, away: 1 });
    expect(res.status).toBe(200);
    expect(res.body.score).toEqual({ home: 2, away: 1 });
    expect(res.body.status).toBe('live');
  });

  it('returns 400 when scores are missing', async () => {
    const res = await request(app).put('/api/games/1/score').send({});
    expect(res.status).toBe(400);
  });
});

describe('PUT /api/games/:id/finish', () => {
  it('marks a game as finished', async () => {
    const res = await request(app).put('/api/games/1/finish');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('finished');
  });

  it('returns 404 for unknown game', async () => {
    const res = await request(app).put('/api/games/9999/finish');
    expect(res.status).toBe(404);
  });
});
