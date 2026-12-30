import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const staticDir = path.join(__dirname, 'workshield-bd (1)', 'workshield');
const firebaseConfigPath = path.join(__dirname, 'firebase-applet-config.json');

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
  res.sendFile(path.join(staticDir, 'docs.html'));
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
