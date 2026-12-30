import { answerRagQuery } from '../rag_engine.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const { message, role, lang, history } = body;
    if (typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Please enter a question.' });
    }
    const result = await answerRagQuery({ message, role, lang, history });
    return res.status(200).json(result);
  } catch (err) {
    const rawStatus = Number(err?.statusCode || err?.status || 0);
    const status = rawStatus >= 400 && rawStatus <= 599 ? rawStatus : 500;
    const msg = err instanceof Error ? err.message : 'Assistant request failed.';
    return res.status(status).json({ error: msg });
  }
}
