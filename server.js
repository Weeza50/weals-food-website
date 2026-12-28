'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ROOT_DIR = path.resolve(__dirname);

const BLOCKED_FILES = new Set([
  'server.js',
  'package.json',
  'package-lock.json',
  'metadata.json',
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.zip': 'application/zip',
  '.pdf': 'application/pdf',
};

function sendError(res, statusCode, message) {
  res.writeHead(statusCode, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(message);
}

function resolveSafePath(urlPathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }

  if (decodedPath.includes('\0')) {
    return null;
  }

  const normalized = path.posix.normalize(decodedPath);
  const relativePath = normalized === '/' ? 'index.html' : normalized.replace(/^\/+/, '');

  const segments = relativePath.split('/').filter(Boolean);
  if (segments.length === 0) {
    return path.join(ROOT_DIR, 'index.html');
  }

  // Block hidden dotfiles, parent traversal, and server config files
  if (segments.some((seg) => seg.startsWith('.') || seg === '..' || seg === 'node_modules')) {
    return null;
  }
  if (segments.length === 1 && BLOCKED_FILES.has(segments[0])) {
    return null;
  }

  const resolved = path.resolve(ROOT_DIR, ...segments);
  if (resolved !== ROOT_DIR && !resolved.startsWith(ROOT_DIR + path.sep)) {
    return null;
  }

  return resolved;
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    sendError(res, 405, 'Method Not Allowed');
    return;
  }

  let pathname = '/';
  try {
    const parsedUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    pathname = parsedUrl.pathname;
  } catch {
    sendError(res, 400, 'Bad Request');
    return;
  }

  let filePath = resolveSafePath(pathname);
  if (!filePath) {
    sendError(res, 403, 'Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
      fs.stat(filePath, (indexErr, indexStats) => {
        if (indexErr || !indexStats.isFile()) {
          sendError(res, 404, 'Not Found');
          return;
        }
        streamFile(req, res, filePath, indexStats);
      });
      return;
    }

    if (err || !stats.isFile()) {
      // Allow clean extensionless routes (e.g., /about -> /about.html)
      if (!path.extname(filePath)) {
        const htmlCandidate = filePath + '.html';
        fs.stat(htmlCandidate, (htmlErr, htmlStats) => {
          if (htmlErr || !htmlStats.isFile()) {
            sendError(res, 404, 'Not Found');
            return;
          }
          streamFile(req, res, htmlCandidate, htmlStats);
        });
        return;
      }
      sendError(res, 404, 'Not Found');
      return;
    }

    streamFile(req, res, filePath, stats);
  });
});

function streamFile(req, res, filePath, stats) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': stats.size,
    'Cache-Control': 'no-cache',
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  const stream = fs.createReadStream(filePath);
  stream.on('error', () => {
    if (!res.headersSent) {
      sendError(res, 500, 'Internal Server Error');
    } else {
      res.destroy();
    }
  });
  stream.pipe(res);
}

server.listen(PORT, HOST, () => {
  console.log(`Static server listening at http://${HOST}:${PORT}`);
});
