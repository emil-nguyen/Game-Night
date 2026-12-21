// Game Night server: PeerJS matchmaking (/peer) + a small mailbox for messages to offline friends (/mail).
const express = require('express');
const cors = require('cors');
const http = require('http');
const { ExpressPeerServer } = require('peer');

const app = express();
app.use(cors());
app.use(express.json({ limit: '4kb' }));

const boxes = new Map(); // mailbox key -> [{ f, x, t }]
const WEEK = 7 * 24 * 3600 * 1000;

app.get('/', (_req, res) => res.send('Game Night server is running.'));

app.post('/mail/:k', (req, res) => {
  const k = req.params.k;
  const { f, x } = req.body || {};
  if (!/^[A-Za-z0-9]{8,64}$/.test(k) || typeof f !== 'string' || typeof x !== 'string' || !x) return res.sendStatus(400);
  const list = (boxes.get(k) || []).filter(m => Date.now() - m.t < WEEK);
  list.push({ f: f.slice(0, 8), x: x.slice(0, 1000), t: Date.now() });
  while (list.length > 100) list.shift();
  boxes.set(k, list);
  res.sendStatus(204);
});

app.get('/mail/:k', (req, res) => {
  const list = (boxes.get(req.params.k) || []).filter(m => Date.now() - m.t < WEEK);
  boxes.delete(req.params.k); // delivered once
  res.json(list);
});

const server = http.createServer(app);
app.use('/peer', ExpressPeerServer(server, { path: '/', allow_discovery: false }));
server.listen(process.env.PORT || 9000, () => console.log('Game Night server listening'));
