'use strict';

const express = require('express');
const path = require('path');
const rateLimit = require('express-rate-limit');
const gamesRouter = require('./routes/games');

const app = express();
const PORT = process.env.PORT || 3000;

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200
});

app.use(express.json());
app.use(limiter);
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/games', gamesRouter);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Football Games server running on port ${PORT}`);
  });
}

module.exports = app;
