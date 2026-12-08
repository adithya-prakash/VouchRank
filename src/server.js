require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');
const rolesRouter = require('./routes/roles');
const candidatesRouter = require('./routes/candidates');
const vouchesRouter = require('./routes/vouches');

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', database: db.getMode(), timestamp: new Date().toISOString() });
});

app.use('/api/roles', rolesRouter);
app.use('/api/candidates', candidatesRouter);
app.use('/api/vouches', vouchesRouter);

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

async function start() {
  const dbStatus = await db.initDatabase();
  app.listen(PORT, () => {
    console.log(`VouchRank running on http://localhost:${PORT} (storage: ${dbStatus.mode})`);
  });
}

start();
