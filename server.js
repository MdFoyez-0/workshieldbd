import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerRagQuery } from './rag_engine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const staticDir = path.join(__dirname, 'workshield-bd (1)', 'workshield');
const firebaseConfigPath = path.join(__dirname, 'firebase-applet-config.json');
const envPath = path.join(__dirname, '.env');

if (fs.existsSync(envPath) && typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile(envPath);
  } catch (err) {
    console.warn('Could not load .env file:', err?.message || err);
  }
}

app.use(express.json({ limit: '32kb' }));

const chatRateMap = new Map();
const CHAT_WINDOW_MS = 60_000;
const CHAT_MAX_REQ = 20;

function checkChatRateLimit(req, res, next) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'local').split(',')[0].trim();
  const now = Date.now();
  const prev = chatRateMap.get(ip) || [];
  const recent = prev.filter((ts) => now - ts < CHAT_WINDOW_MS);
  if (recent.length >= CHAT_MAX_REQ) {
    return res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
  }
  recent.push(now);
  chatRateMap.set(ip, recent);
  if (chatRateMap.size > 500) {
    for (const [k, v] of chatRateMap) {
      if (!v.some((ts) => now - ts < CHAT_WINDOW_MS)) chatRateMap.delete(k);
    }
  }
  next();
}

app.post('/api/chat', checkChatRateLimit, async (req, res) => {
  try {
    const { message, role, lang, history } = req.body || {};
    if (typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Please enter a question.' });
    }
    const result = await answerRagQuery({ message, role, lang, history });
    return res.json(result);
  } catch (err) {
    const rawStatus = Number(err?.statusCode || err?.status || 0);
    const status = rawStatus >= 400 && rawStatus <= 599 ? rawStatus : 500;
    const msg = err instanceof Error ? err.message : 'Assistant request failed.';
    if (status === 503 && msg.includes('GEMINI_API_KEY')) {
      return res.status(503).json({
        error: 'Gemini API key is not configured yet. Please add or select GEMINI_API_KEY in Settings > Secrets, then restart the app.',
      });
    }
    if (status === 403 || status === 400 || msg.includes('API_KEY_INVALID')) {
      console.error('RAG chat auth/config error:', msg);
    } else if (status >= 500) {
      console.error('RAG chat error:', msg);
    }
    return res.status(status).json({ error: msg });
  }
});

app.get('/firebase-applet-config.json', (_req, res) => {
  try {
    const raw = fs.readFileSync(firebaseConfigPath, 'utf8');
    const cfg = JSON.parse(raw);
    return res.json({
      projectId: cfg.projectId || '',
      appId: cfg.appId || '',
      apiKey: cfg.apiKey || '',
      authDomain: cfg.authDomain || '',
      firestoreDatabaseId: cfg.firestoreDatabaseId || '',
      storageBucket: cfg.storageBucket || '',
      messagingSenderId: cfg.messagingSenderId || '',
      measurementId: cfg.measurementId || ''
    });
  } catch {
    return res.status(404).json({ error: 'Firebase configuration not available' });
  }
});

app.get('/docs', (_req, res) => {
  return res.sendFile(path.join(staticDir, 'docs.html'));
});

app.use(express.static(staticDir, { index: 'index.html' }));

app.use((req, res, next) => {
  if (req.method === 'GET' && !path.extname(req.path)) {
    return res.sendFile(path.join(staticDir, 'index.html'));
  }
  next();
});

app.listen(PORT, HOST, () => {
  console.log(`WorkShield BD server running at http://${HOST}:${PORT}`);
});
