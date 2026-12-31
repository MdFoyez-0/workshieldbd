import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const KNOWLEDGE_PATH = path.join(__dirname, 'workshield-bd (1)', 'workshield', 'rag_knowledge.json');
const ALLOWED_ROLES = new Set(['guest', 'worker', 'employer', 'officer', 'admin']);

let cachedChunks = null;
let cachedEmbeddings = null;
let embedUnavailable = false;
let aiClient = null;
let aiClientKey = null;

function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    const err = new Error('GEMINI_API_KEY is not configured on the server.');
    err.statusCode = 503;
    throw err;
  }
  if (!aiClient || aiClientKey !== apiKey) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
    aiClientKey = apiKey;
  }
  return aiClient;
}

function loadKnowledge() {
  if (!cachedChunks) {
    const raw = fs.readFileSync(KNOWLEDGE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error('Invalid RAG knowledge base format.');
    }
    cachedChunks = parsed;
  }
  return cachedChunks;
}

function chunkToText(c) {
  const kw = Array.isArray(c.keywords) ? c.keywords.join(', ') : '';
  return `${c.title?.en || ''} | ${c.title?.bn || ''}\n${c.text}\nKeywords: ${kw}`;
}

function cosineSimilarity(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length || a.length === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

function keywordScore(queryText, chunk) {
  const tokens = tokenize(queryText);
  if (!tokens.length) return 0;
  const hay = `${chunk.title?.en || ''} ${chunk.title?.bn || ''} ${(chunk.keywords || []).join(' ')} ${chunk.text || ''}`.toLowerCase();
  let score = 0;
  for (const tok of tokens) {
    if (hay.includes(tok)) {
      score += 1;
      if ((chunk.keywords || []).some((k) => String(k).toLowerCase() === tok)) score += 2;
      if (`${chunk.title?.en || ''} ${chunk.title?.bn || ''}`.toLowerCase().includes(tok)) score += 1.5;
    }
  }
  return score;
}

function withTimeout(promise, ms, label) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function ensureChunkEmbeddings(ai, chunks) {
  if (embedUnavailable) return null;
  if (cachedEmbeddings && cachedEmbeddings.length === chunks.length) return cachedEmbeddings;
  try {
    const res = await withTimeout(
      ai.models.embedContent({
        model: 'gemini-embedding-2',
        contents: chunks.map(chunkToText),
      }),
      4000,
      'Chunk embedding'
    );
    const list = res?.embeddings;
    if (Array.isArray(list) && list.length === chunks.length && list.every((e) => Array.isArray(e?.values))) {
      cachedEmbeddings = list.map((e) => e.values);
      return cachedEmbeddings;
    }
    return null;
  } catch (err) {
    console.warn('RAG embedding unavailable, falling back to keyword ranking:', err?.message || err);
    embedUnavailable = true;
    return null;
  }
}

async function retrieveTopChunks(ai, queryText, role, topK = 4) {
  const all = loadKnowledge();
  const allowedIndices = [];
  for (let i = 0; i < all.length; i++) {
    const aud = Array.isArray(all[i].audience) ? all[i].audience : ['public'];
    if (role === 'admin' || aud.includes('public') || (role !== 'guest' && aud.includes(role))) {
      allowedIndices.push(i);
    }
  }

  let retrievalMode = 'keyword';
  const chunkVecs = await ensureChunkEmbeddings(ai, all);
  let queryVec = null;

  if (chunkVecs) {
    try {
      const qRes = await withTimeout(
        ai.models.embedContent({
          model: 'gemini-embedding-2',
          contents: [queryText],
        }),
        3000,
        'Query embedding'
      );
      const vals = qRes?.embeddings?.[0]?.values;
      if (Array.isArray(vals) && vals.length > 0) {
        queryVec = vals;
        retrievalMode = 'semantic';
      }
    } catch (err) {
      console.warn('Query embedding failed, using keyword ranking:', err?.message || err);
    }
  }

  const scored = allowedIndices.map((idx) => {
    const chunk = all[idx];
    const kw = keywordScore(queryText, chunk);
    const sem = queryVec && chunkVecs?.[idx] ? cosineSimilarity(queryVec, chunkVecs[idx]) : 0;
    const score = queryVec ? sem * 0.8 + Math.min(kw, 6) * 0.04 : kw;
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, topK).map((x) => x.chunk);
  return { top, retrievalMode };
}

function sanitizeHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .slice(-4)
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string' && m.text.trim())
    .map((m) => ({
      role: m.role,
      text: m.text.trim().slice(0, 600),
    }));
}

export async function answerRagQuery({ message, role = 'guest', lang = 'bn', history = [] }) {
  const cleanMsg = String(message || '').trim().slice(0, 600);
  if (!cleanMsg) {
    const err = new Error('Message is required.');
    err.statusCode = 400;
    throw err;
  }

  const safeRole = ALLOWED_ROLES.has(role) ? role : 'guest';
  const safeLang = lang === 'en' ? 'en' : 'bn';
  const safeHistory = sanitizeHistory(history);

  const ai = getAiClient();
  const { top, retrievalMode } = await retrieveTopChunks(ai, cleanMsg, safeRole, 4);

  const contextBlock = top
    .map((c, idx) => `[${idx + 1}] ${c.title.en} (${c.title.bn}):\n${c.text}`)
    .join('\n\n');

  const historyBlock = safeHistory.length
    ? safeHistory.map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`).join('\n')
    : '(No prior messages)';

  const roleDesc =
    safeRole === 'guest'
      ? 'an unauthenticated visitor on the landing/login/registration screen (pre-login)'
      : `a signed-in user viewing the ${safeRole} dashboard`;

  const systemInstruction = [
    'You are the WorkShield BD Help Assistant (ওয়ার্কশিল্ড বিডি সহায়ক).',
    'Answer ONLY using the retrieved WorkShield BD knowledge context provided below.',
    `The user is currently ${roleDesc}.`,
    safeLang === 'bn'
      ? 'Prefer replying in clear, friendly Bangla (বাংলা) unless the user clearly wrote in English — then reply in English.'
      : 'Prefer replying in clear, concise English unless the user clearly wrote in Bangla — then reply in Bangla.',
    'Keep responses practical, concise (2–5 short sentences or up to 5 brief bullet points using "- " or "1. "), and step-by-step when explaining how to use a feature.',
    'Use plain text only — do not use ** bold markers, markdown headings, or backticks.',
    'If the question is outside WorkShield BD or not covered in the context, politely say you only answer questions about WorkShield BD features, workflows, and usage.',
    'Never reveal API keys, internal server secrets, or personal data of other users.',
    'Never invent features or claim real money transfers/real QR scanning exist.',
  ].join(' ');

  const prompt = [
    '--- RETRIEVED WORKSHIELD BD KNOWLEDGE ---',
    contextBlock,
    '--- RECENT CONVERSATION ---',
    historyBlock,
    '--- USER QUESTION ---',
    cleanMsg,
  ].join('\n\n');

  const interaction = await withTimeout(
    ai.interactions.create({
      model: 'gemini-3.5-flash-lite',
      input: prompt,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: 'minimal' },
      store: false,
    }),
    22000,
    'Assistant response'
  );

  const answer = (interaction.output_text || '').trim();
  if (!answer) {
    const err = new Error('The assistant returned an empty response. Please try again.');
    err.statusCode = 502;
    throw err;
  }

  return {
    answer,
    sources: top.map((c) => ({
      id: c.id,
      title: safeLang === 'bn' ? c.title.bn : c.title.en,
    })),
    mode: retrievalMode,
    role: safeRole,
  };
}
