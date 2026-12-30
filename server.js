import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const staticDir = path.join(__dirname, 'workshield-bd (1)', 'workshield');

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
