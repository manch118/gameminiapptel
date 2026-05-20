import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const loadEnv = async () => {
  const envPath = path.join(rootDir, '.env');

  if (!existsSync(envPath)) return;

  const content = await readFile(envPath, 'utf8');

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const separatorIndex = trimmed.indexOf('=');
    if (separatorIndex === -1) continue;

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim().replace(/^["']|["']$/g, '');

    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
};

await loadEnv();

const port = Number(process.env.PORT || 3000);
const botToken = process.env.TELEGRAM_BOT_TOKEN;
const webAppUrl = process.env.WEBAPP_URL || `http://localhost:${port}`;

const mimeTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.svg', 'image/svg+xml'],
  ['.ico', 'image/x-icon']
]);

const sendJson = (res, statusCode, body) => {
  res.writeHead(statusCode, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
};

const serveStatic = async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host}`);

  if (url.pathname === '/health') {
    sendJson(res, 200, {
      ok: true,
      bot: Boolean(botToken),
      webAppUrl
    });
    return;
  }

  const requestedPath = url.pathname === '/' ? '/index.html' : url.pathname;
  const safePath = path.normalize(requestedPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(distDir, safePath);

  if (!filePath.startsWith(distDir)) {
    sendJson(res, 403, { ok: false, error: 'Forbidden' });
    return;
  }

  if (!existsSync(filePath)) {
    filePath = path.join(distDir, 'index.html');
  }

  try {
    const file = await readFile(filePath);
    const ext = path.extname(filePath);
    res.writeHead(200, {
      'content-type': mimeTypes.get(ext) || 'application/octet-stream'
    });
    res.end(file);
  } catch {
    sendJson(res, 404, { ok: false, error: 'Build not found. Run npm run build first.' });
  }
};

const telegramApi = async (method, payload) => {
  const response = await fetch(`https://api.telegram.org/bot${botToken}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await response.json();

  if (!data.ok) {
    throw new Error(`${method} failed: ${JSON.stringify(data)}`);
  }

  return data.result;
};

const sendStartMessage = (chatId) => {
  return telegramApi('sendMessage', {
    chat_id: chatId,
    text: 'Tavern of Bones готова. Жми кнопку и играй в Telegram.',
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: 'Играть',
            web_app: { url: webAppUrl }
          }
        ]
      ]
    }
  });
};

const startBotPolling = async () => {
  if (!botToken || botToken.includes('replace_me')) {
    console.warn('TELEGRAM_BOT_TOKEN is empty. HTTP server started, bot polling skipped.');
    return;
  }

  console.log('Telegram bot polling started');

  let offset = 0;

  while (true) {
    try {
      const updates = await telegramApi('getUpdates', {
        offset,
        timeout: 30,
        allowed_updates: ['message']
      });

      for (const update of updates) {
        offset = update.update_id + 1;

        const message = update.message;
        const text = message?.text || '';
        const chatId = message?.chat?.id;

        if (!chatId) continue;

        if (text.startsWith('/start')) {
          await sendStartMessage(chatId);
        }
      }
    } catch (error) {
      console.error(error.message);
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
};

const server = createServer((req, res) => {
  serveStatic(req, res);
});

server.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
  console.log(`Web App URL for Telegram: ${webAppUrl}`);
});

startBotPolling();
