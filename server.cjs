const express = require('express');
const crypto = require('crypto');
try { process.loadEnvFile(); } catch {}
const app = express();
app.use(express.json({ limit: '5kb' }));
app.use(express.static(__dirname + '/dist'));
const rooms = new Map(), cache = new Map(); 
const fs = require('fs'), DB = __dirname + '/rooms.json';
const save = () => fs.writeFileSync(DB, JSON.stringify([...rooms], (k, v) => k === 'clients' ? undefined : v instanceof Set ? [...v] : v));
try {
  for (const [code, r] of JSON.parse(fs.readFileSync(DB))) {
    for (const s of [r.current, ...r.queue]) if (s) s.votes = new Set(s.votes);
    rooms.set(code, { ...r, clients: new Set() });
  }
} catch {}

function view(r, user) {
  const song = s => s && { id: s.id, title: s.title, votes: s.votes.size, voted: s.votes.has(user) };
  return { name: r.name, host: r.host, members: new Set([...r.clients].map(c => c.user)).size, current: song(r.current), paused: r.paused,
    queue: [...r.queue].sort((a, b) => b.votes.size - a.votes.size || a.at - b.at).map(song) };
}
const send = r => { save(); r.clients.forEach(c => c.res.write(`data: ${JSON.stringify(view(r, c.user))}\n\n`)); };

app.post('/api/rooms', (req, res) => {
  let code;
  do code = crypto.randomBytes(3).toString('hex').toUpperCase(); while (rooms.has(code));
  const key = crypto.randomUUID();
  const text = (v, d) => String(v || d).slice(0, 40);
  rooms.set(code, { key, name: text(req.body?.name, 'Jam Room'), host: text(req.body?.host, 'Host'), queue: [], current: null, paused: false, clients: new Set() });
  save();
  res.json({ code, key });
});

app.param('code', (req, res, next, code) => {
  req.room = rooms.get(code.toUpperCase());
  req.room ? next() : res.status(404).json({ error: 'Room not found' });
});

app.get('/api/rooms/:code/events', (req, res) => {
  res.set({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', 'X-Accel-Buffering': 'no' });
  const c = { res, user: String(req.query.user) };
  req.room.clients.add(c);
  send(req.room);
  req.on('close', () => { if (req.room.clients.delete(c) && rooms.has(req.params.code.toUpperCase())) send(req.room); });
});

app.get('/api/search', async (req, res) => {
  const q = String(req.query.q || '').trim().slice(0, 200);
  if (!q) return res.json([]);
  try {
    const link = q.match(/(?:youtu\.be\/|[?&]v=|shorts\/)([\w-]{11})/);
    if (link) {
      const r = await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + link[1]));
      return r.ok ? res.json([{ id: link[1], title: (await r.json()).title }]) : res.status(400).json({ error: 'This video cannot be played' });
    }
    const key = process.env.YOUTUBE_API_KEY;
    if (!key) return res.status(400).json({ error: 'Search needs an API key. Paste a YouTube link for now.' });
    const k = q.toLowerCase();
    if (!cache.has(k)) {
      const r = await fetch('https://www.googleapis.com/youtube/v3/search?' + new URLSearchParams(
        { part: 'snippet', type: 'video', videoEmbeddable: 'true', videoCategoryId: '10', maxResults: '6', q, key }));
      if (!r.ok) return res.status(502).json({ error: 'YouTube search failed. Check the API key or daily quota.' });
      const decode = s => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
      cache.set(k, (await r.json()).items.map(i => ({ id: i.id.videoId, title: decode(i.snippet.title) })));
    }
    res.json(cache.get(k));
  } catch { res.status(502).json({ error: 'Could not reach YouTube' }); }
});

app.post('/api/rooms/:code/songs', (req, res) => {
  const r = req.room, { id, title, user } = req.body || {};
  if (!/^[\w-]{11}$/.test(id) || !title || !user) return res.status(400).json({ error: 'Galat request' });
  if (r.current?.id === id || r.queue.some(s => s.id === id)) return res.status(409).json({ error: 'This song is already added' });
  if (r.queue.filter(s => s.by === user).length >= 3) return res.status(429).json({ error: 'Aapke 3 gaane queue mein hain' });
  r.queue.push({ id, title: String(title).slice(0, 150), by: user, votes: new Set([user]), at: Date.now() });
  send(r); res.json({});
});

app.post('/api/rooms/:code/vote', (req, res) => {
  const { id, user } = req.body || {};
  const s = req.room.queue.find(s => s.id === id);
  if (!s || !user) return res.status(404).json({ error: 'Song not found' });
  s.votes.delete(user) || s.votes.add(user);
  send(req.room); res.json({});
});

app.post('/api/rooms/:code/host', (req, res) => {
  const r = req.room, { key, action, id } = req.body || {};
  if (key !== r.key) return res.status(403).json({ error: 'Sirf host' });
  if (action === 'delete') {
    rooms.delete(req.params.code.toUpperCase()); save();
    r.clients.forEach(c => c.res.end('data: {"deleted":true}\n\n')); r.clients.clear();
    return res.json({});
  }
  if (action === 'pause') r.paused = !r.paused;
  // id check: a repeated "ended" event must not skip two songs
  if (action === 'next' && (r.current?.id ?? null) === (id ?? null)) {
    const top = view(r).queue[0];
    r.current = top ? r.queue.splice(r.queue.findIndex(s => s.id === top.id), 1)[0] : null;
    r.paused = false;
  }
  send(r); res.json({});
});

app.listen(process.env.PORT || 3000, () => console.log('http://localhost:' + (process.env.PORT || 3000)));
