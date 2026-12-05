import 'dotenv/config';
import express from 'express';
import { createServer as createHttpServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { handleApiRequest } from './api-core.js';

const app = express();
const httpServer = createHttpServer(app);
const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 3000);
const distDirectory = fileURLToPath(new URL('../dist/', import.meta.url));

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '32kb' }));
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use('/api', async (req, res) => {
  try {
    const result = await handleApiRequest({
      method: req.method,
      pathname: req.originalUrl,
      headers: req.headers,
      body: req.body,
      ip: req.ip,
    });
    for (const [name, value] of Object.entries(result.headers || {})) {
      res.setHeader(name, value);
    }
    res.status(result.statusCode).json(result.body);
  } catch (error) {
    console.error('API request failed:', error);
    res.status(500).json({ error: 'The API could not complete the request.' });
  }
});

if (isProduction) {
  app.use(express.static(distDirectory));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    return res.sendFile(path.join(distDirectory, 'index.html'));
  });
} else {
  const vite = await createViteServer({ server: { middlewareMode: true, hmr: { server: httpServer } }, appType: 'spa' });
  app.use(vite.middlewares);
}

httpServer.listen(port, '0.0.0.0', () => {
  console.log(`ASE Club app listening on port ${port}`);
});
