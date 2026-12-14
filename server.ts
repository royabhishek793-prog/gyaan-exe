import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ImageTask, ThinkingLevel } from '@google/genai';
import {
  DRIVE_MEME_FOLDER_ID,
  DRIVE_MEME_FOLDER_URL,
  isValidDriveFileId,
  parseDriveEmbeddedFolderHtml,
  queryDriveMemes,
  type DriveMemeItem,
} from './src/utils/driveMemeParser.ts';
import {
  CURATED_REDDIT_JOKES,
  REDDIT_JOKES_SUBREDDIT_URL,
  filterRedditJokes,
  parseRedditListingJson,
  type RedditJoke,
  type RedditJokeCategory,
} from './src/data/redditJokes.ts';
import { SlidingWindowRateLimiter } from './src/utils/rateLimiter.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Instant startup index hydrated from the exact Google Drive folder + non-blocking 30-min live refresh
const DRIVE_CACHE_TTL_MS = 30 * 60 * 1000;
type DriveIndexSnapshot = { items: DriveMemeItem[]; ids: Set<string>; fetchedAt: number };

function hydrateSeedDriveIndex(): DriveIndexSnapshot | null {
  try {
    const seedPath = path.resolve(__dirname, 'src/data/driveMemeIndex.json');
    if (!fs.existsSync(seedPath)) return null;
    const raw = JSON.parse(fs.readFileSync(seedPath, 'utf-8')) as Array<{
      id: string;
      name: string;
      fileName: string;
    }>;
    const items: DriveMemeItem[] = raw
      .filter((entry) => entry && isValidDriveFileId(entry.id))
      .map((entry) => ({
        id: entry.id,
        name: entry.name,
        fileName: entry.fileName,
        viewUrl: `https://drive.google.com/file/d/${entry.id}/view`,
        thumbUrl: `/api/drive-meme-image/${entry.id}?w=480`,
        fullUrl: `/api/drive-meme-image/${entry.id}?w=1000`,
      }));
    return {
      items,
      ids: new Set(items.map((i) => i.id)),
      fetchedAt: Date.now(),
    };
  } catch {
    return null;
  }
}

let cachedDriveMemes: DriveIndexSnapshot | null = hydrateSeedDriveIndex();
let driveFetchInFlight: Promise<DriveIndexSnapshot> | null = null;

async function refreshDriveMemeIndexFromGoogle(): Promise<DriveIndexSnapshot> {
  if (driveFetchInFlight) return driveFetchInFlight;

  driveFetchInFlight = (async () => {
    const res = await fetch(
      `https://drive.google.com/embeddedfolderview?id=${DRIVE_MEME_FOLDER_ID}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; GYAAN.exe/1.0)',
          Accept: 'text/html',
        },
        signal: AbortSignal.timeout(45_000),
      }
    );
    if (!res.ok) {
      throw new Error(`Google Drive folder responded with HTTP ${res.status}`);
    }
    const html = await res.text();
    const items = parseDriveEmbeddedFolderHtml(html);
    if (items.length === 0 && cachedDriveMemes) {
      return cachedDriveMemes;
    }
    const ids = new Set(items.map((item) => item.id));
    const snapshot = { items, ids, fetchedAt: Date.now() };
    cachedDriveMemes = snapshot;
    return snapshot;
  })().finally(() => {
    driveFetchInFlight = null;
  });

  return driveFetchInFlight;
}

async function getDriveMemeIndex(): Promise<DriveIndexSnapshot> {
  const now = Date.now();
  if (cachedDriveMemes) {
    if (now - cachedDriveMemes.fetchedAt >= DRIVE_CACHE_TTL_MS && !driveFetchInFlight) {
      // Refresh gently in the background without ever blocking the reader
      refreshDriveMemeIndexFromGoogle().catch(() => {});
    }
    return cachedDriveMemes;
  }
  return refreshDriveMemeIndexFromGoogle();
}

function getStandardAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getImageBetaAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      apiVersion: 'v1beta',
      timeout: 300_000,
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  if (err instanceof Error && err.message === 'GEMINI_API_KEY_MISSING') {
    return {
      status: 503,
      message:
        'A paid Gemini API key is required for this studio feature. Add or select your billing-enabled API key in Settings > Secrets.',
    };
  }
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('403')) {
    return {
      status: 403,
      message:
        'Gemini API access was denied or the API key is invalid. Please check your key in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message:
        'Gemini API quota exceeded or a paid-tier API key is required for this model. Select a billing-enabled key in Settings > Secrets.',
    };
  }
  console.error('Editorial AI error:', err);
  return {
    status: 500,
    message: 'Editorial AI request failed. Please try again in a moment.',
  };
}

function sanitizeServerSvg(rawSvg: string): string {
  return rawSvg
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?>[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '');
}

function isGeminiConfigured(): boolean {
  const apiKey = process.env.GEMINI_API_KEY;
  return (
    process.env.ENABLE_EDITORIAL_AI === 'true' &&
    Boolean(apiKey && apiKey.trim().length > 10 && apiKey !== 'MY_GEMINI_API_KEY')
  );
}

function createRateLimitMiddleware(limiter: SlidingWindowRateLimiter) {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const result = limiter.check(clientIp);
    if (!result.allowed) {
      res.setHeader('Retry-After', String(result.retryAfterSeconds));
      return res.status(429).json({
        error: 'Too many requests. Please pause a moment and try again.',
      });
    }
    return next();
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '2mb' }));

  // Baseline security headers (iframe-compatible for preview & embeds)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    if (isProduction) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
      res.setHeader(
        'Content-Security-Policy',
        [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' https://apis.google.com https://www.gstatic.com https://accounts.google.com https://www.googletagmanager.com https://*.googletagmanager.com",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' https://fonts.gstatic.com data:",
          "img-src 'self' data: blob: https://lh3.googleusercontent.com https://*.googleusercontent.com https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.googletagmanager.com https://*.googletagmanager.com https://www.google.com",
          "connect-src 'self' https://*.googleapis.com https://*.firebaseio.com https://*.firebaseapp.com https://*.cloudfunctions.net wss://*.firebaseio.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://apis.google.com https://accounts.google.com https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.googletagmanager.com https://*.googletagmanager.com https://stats.g.doubleclick.net https://www.google.com",
          "frame-src 'self' https://*.firebaseapp.com https://accounts.google.com",
          "object-src 'none'",
          "base-uri 'self'",
        ].join('; ')
      );
    }
    next();
  });

  const aiRateLimit = createRateLimitMiddleware(new SlidingWindowRateLimiter(12, 10 * 60 * 1000));
  const readApiRateLimit = createRateLimitMiddleware(new SlidingWindowRateLimiter(90, 60 * 1000));
  const imageProxyRateLimit = createRateLimitMiddleware(new SlidingWindowRateLimiter(120, 60 * 1000));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', publication: 'GYAAN.exe' });
  });

  app.get('/api/capabilities', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ aiEnabled: isGeminiConfigured() });
  });

  // Live Google Drive Meme Library Index (parsed from DRIVE_MEME_FOLDER_URL)
  app.get('/api/drive-memes', readApiRateLimit, async (req, res) => {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q.slice(0, 120) : '';
      const page = Number(req.query.page || 1);
      const limit = Number(req.query.limit || 24);
      const index = await getDriveMemeIndex();
      const result = queryDriveMemes(index.items, q, page, limit);
      return res.json({
        folderUrl: DRIVE_MEME_FOLDER_URL,
        totalInFolder: index.items.length,
        ...result,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to reach Google Drive folder.';
      return res.status(502).json({
        error: `Could not load live Google Drive meme library: ${message}`,
        folderUrl: DRIVE_MEME_FOLDER_URL,
      });
    }
  });

  // Allowlist-hardened image proxy for files inside the GYAAN.exe Google Drive Meme folder
  app.get('/api/drive-meme-image/:fileId', imageProxyRateLimit, async (req, res) => {
    try {
      const fileId = String(req.params.fileId || '');
      if (!isValidDriveFileId(fileId)) {
        return res.status(400).send('Invalid Drive file ID');
      }

      const index = await getDriveMemeIndex();
      if (!index.ids.has(fileId)) {
        return res.status(404).send('Meme template not found in GYAAN.exe Drive folder');
      }

      const requestedWidth = Number(req.query.w || 480);
      const safeWidth = requestedWidth >= 800 ? 1000 : 480;
      const upstream = await fetch(`https://lh3.googleusercontent.com/d/${fileId}=w${safeWidth}`, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; GYAAN.exe/1.0)' },
        signal: AbortSignal.timeout(15_000),
      });

      const contentType = upstream.headers.get('content-type') || '';
      if (!upstream.ok || !contentType.startsWith('image/')) {
        return res.status(502).send('Unable to load meme image from Google Drive');
      }

      const buffer = Buffer.from(await upstream.arrayBuffer());
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.send(buffer);
    } catch {
      return res.status(502).send('Google Drive image proxy failed');
    }
  });

  // r/Jokes endpoint: attempts live SFW Reddit feed with fast fallback to curated r/Jokes anthology
  let cachedLiveJokes: { items: RedditJoke[]; fetchedAt: number } | null = null;
  const JOKES_CACHE_TTL_MS = 15 * 60 * 1000;

  app.get('/api/reddit-jokes', readApiRateLimit, async (req, res) => {
    const rawCat = typeof req.query.category === 'string' ? req.query.category : 'all';
    const allowedCats = new Set(['all', 'science-math', 'economics-politics', 'mind-philosophy', 'wordplay-classics']);
    const category = (allowedCats.has(rawCat) ? rawCat : 'all') as 'all' | RedditJokeCategory;
    const q = typeof req.query.q === 'string' ? req.query.q.slice(0, 120) : '';

    let liveItems: RedditJoke[] = [];
    const now = Date.now();
    if (cachedLiveJokes && now - cachedLiveJokes.fetchedAt < JOKES_CACHE_TTL_MS) {
      liveItems = cachedLiveJokes.items;
    } else {
      try {
        const upstream = await fetch('https://www.reddit.com/r/Jokes/top.json?t=month&limit=20&raw_json=1', {
          headers: {
            'User-Agent': 'web:gyaan-exe:1.0 (by /u/gyaan_editorial)',
            Accept: 'application/json',
          },
          signal: AbortSignal.timeout(3_000),
        });
        if (upstream.ok) {
          const json = await upstream.json();
          liveItems = parseRedditListingJson(json).slice(0, 12);
        }
      } catch {
        // Reddit frequently blocks datacenter IPs; fall back seamlessly to curated r/Jokes classics
      }
      cachedLiveJokes = { items: liveItems, fetchedAt: Date.now() };
    }

    const combined = [...liveItems, ...CURATED_REDDIT_JOKES];
    const filtered = filterRedditJokes(combined, category, q);
    return res.json({
      source: liveItems.length > 0 ? 'live+curated' : 'curated',
      subreddit: 'r/Jokes',
      subredditUrl: REDDIT_JOKES_SUBREDDIT_URL,
      total: filtered.length,
      jokes: filtered,
    });
  });

  // High-Thinking Deep Editorial Inquiry (gemini-4-carbon + ThinkingLevel.HIGH, no maxOutputTokens)
  app.post('/api/editorial/deep-think', aiRateLimit, async (req, res) => {
    try {
      if (!isGeminiConfigured()) {
        return res.status(503).json({
          error: 'Editorial AI features are disabled on this server.',
        });
      }
      const { question, articleTitle, articleContext, language } = req.body ?? {};
      if (typeof question !== 'string' || question.trim().length < 3 || question.trim().length > 1500) {
        return res.status(400).json({
          error: 'Please enter a clear question between 3 and 1,500 characters.',
        });
      }

      const ai = getStandardAiClient();
      const langMap: Record<string, string> = {
        en: 'English',
        hi: 'Hindi (Devanagari script, accurate academic and political terminology)',
        gu: 'Gujarati (Gujarati script, accurate academic and political terminology)',
        bn: 'Bengali (Bengali script, accurate academic and political terminology)',
      };
      const targetLang = langMap[String(language || 'en')] || 'English';

      const promptParts = [
        articleTitle ? `Article under discussion: "${String(articleTitle).slice(0, 220)}"` : null,
        articleContext ? `Editorial context: ${String(articleContext).slice(0, 1200)}` : null,
        `Reader question: ${question.trim()}`,
      ].filter(Boolean);

      const response = await ai.models.generateContent({
        model: 'gemini-4-carbon',
        contents: promptParts.join('\n\n'),
        config: {
          systemInstruction:
            `You are the Senior Research Editor of GYAAN.exe ("Serious topics. Unserious internet."). ` +
            `Respond in ${targetLang}. Deliver rigorous, intellectually balanced, non-partisan explanations grounded in ` +
            `political science, psychology, economics, history, or sociology, using crisp Indian and global examples. ` +
            `Clearly separate established facts, scholarly theories, and interpretations. Never invent fake citations or fake memes. ` +
            `Keep the answer structured in 3 concise sections (Core Mechanism, Indian & Global Context, Key Nuance) totaling ~250-400 words.`,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.HIGH,
          },
        },
      });

      const answer = response.text?.trim();
      if (!answer) {
        return res.status(502).json({ error: 'The model returned an empty editorial response.' });
      }

      return res.json({
        answer,
        model: 'gemini-4-carbon',
        thinkingLevel: 'HIGH',
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      return res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // Editable Layered SVG Editorial Diagram Generator (gemini-nano-banana-3 on v1beta + ImageTask.SVG_LAYERING)
  app.post('/api/editorial/svg-layers', aiRateLimit, async (req, res) => {
    try {
      if (!isGeminiConfigured()) {
        return res.status(503).json({
          error: 'Editorial AI features are disabled on this server.',
        });
      }
      const { prompt, aspectRatio } = req.body ?? {};
      if (typeof prompt !== 'string' || prompt.trim().length < 5 || prompt.trim().length > 600) {
        return res.status(400).json({
          error: 'Please enter a diagram brief between 5 and 600 characters.',
        });
      }

      const allowedRatios = new Set(['16:9', '4:3', '1:1', '3:4']);
      const safeRatio = allowedRatios.has(String(aspectRatio)) ? String(aspectRatio) : '16:9';

      const imageBetaAi = getImageBetaAiClient();
      const editorialBrief =
        `Create a clean, flat editorial magazine infographic diagram with distinct, well-organized <g> vector layers ` +
        `(background paper layer, geometric structure layer, data/flow connectors layer, and editable <text> label layer) ` +
        `using a warm cream (#F4F0E6), charcoal (#20231F), terracotta (#A05238), olive (#A0B77A), and butter yellow (#F0D68A) palette. ` +
        `Subject: ${prompt.trim()}. Avoid photorealism; make clean editable vector shapes and legible text labels.`;

      const response = await imageBetaAi.models.generateContent({
        model: 'gemini-nano-banana-3',
        contents: {
          parts: [{ text: editorialBrief }],
        },
        config: {
          imageConfig: {
            task: ImageTask.SVG_LAYERING,
            aspectRatio: safeRatio,
          },
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.HIGH,
          },
        },
      });

      let svgMarkup = '';
      let previewDataUrl: string | null = null;

      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.thought) continue;
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType ?? '';
          if (mime === 'image/svg+xml') {
            svgMarkup = Buffer.from(part.inlineData.data, 'base64').toString('utf-8');
          } else if (mime.startsWith('image/')) {
            previewDataUrl = `data:${mime};base64,${part.inlineData.data}`;
          }
        }
      }

      if (!svgMarkup) {
        return res.status(502).json({
          error: 'Nano Banana 3 did not return an editable SVG layer payload. Try refining your diagram prompt.',
        });
      }

      return res.json({
        svgMarkup: sanitizeServerSvg(svgMarkup),
        previewDataUrl,
        model: 'gemini-nano-banana-3',
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      return res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        setHeaders(res, filePath) {
          if (
            filePath.endsWith('.html') ||
            filePath.endsWith('sw.js') ||
            filePath.endsWith('manifest.webmanifest')
          ) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (
            filePath.includes(`${path.sep}assets${path.sep}`) ||
            filePath.endsWith('.webp') ||
            filePath.endsWith('.png') ||
            filePath.endsWith('.svg') ||
            filePath.endsWith('.ico')
          ) {
            res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
          }
        },
      })
    );
    app.use((_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GYAAN.exe server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start GYAAN.exe server:', err);
  process.exit(1);
});
