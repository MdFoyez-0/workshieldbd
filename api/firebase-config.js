import fs from 'node:fs';
import path from 'node:path';

export default function handler(_req, res) {
  try {
    const cfgPath = path.join(process.cwd(), 'firebase-applet-config.json');
    const raw = fs.readFileSync(cfgPath, 'utf8');
    const cfg = JSON.parse(raw);
    return res.status(200).json({
      projectId: cfg.projectId || '',
      appId: cfg.appId || '',
      apiKey: cfg.apiKey || '',
      authDomain: cfg.authDomain || '',
      firestoreDatabaseId: cfg.firestoreDatabaseId || '',
      storageBucket: cfg.storageBucket || '',
      messagingSenderId: cfg.messagingSenderId || '',
      measurementId: cfg.measurementId || '',
    });
  } catch {
    return res.status(404).json({ error: 'Firebase configuration not available' });
  }
}
