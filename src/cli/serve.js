#!/usr/bin/env node

/**
 * Serve CLI Command - src/cli/serve.js
 * Starts a local development server
 */

import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { readFileSync } from 'fs';
import { existsSync } from 'fs-extra';
import config from '../config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = config.server.port || 3000;
const HOST = config.server.host || 'localhost';
const DIST_DIR = path.resolve(config.outputDir);

/**
 * Simple HTTP server to serve dist directory
 */
const server = http.createServer((req, res) => {
  let filePath = path.join(DIST_DIR, req.url);

  // Handle directory requests - serve index.html
  if (req.url === '/' || req.url.endsWith('/')) {
    filePath = path.join(filePath, 'index.html');
  }

  // Normalize path and prevent directory traversal
  filePath = path.normalize(filePath);
  if (!filePath.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  // Check if file exists
  if (!existsSync(filePath)) {
    // Try index.html for directories
    const indexPath = path.join(filePath, 'index.html');
    if (existsSync(indexPath)) {
      filePath = indexPath;
    } else {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
  }

  // Read and serve file
  try {
    const content = readFileSync(filePath);
    
    // Set content type
    let contentType = 'text/html';
    if (filePath.endsWith('.css')) contentType = 'text/css';
    else if (filePath.endsWith('.js')) contentType = 'application/javascript';
    else if (filePath.endsWith('.png')) contentType = 'image/png';
    else if (filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) contentType = 'image/jpeg';
    else if (filePath.endsWith('.gif')) contentType = 'image/gif';
    else if (filePath.endsWith('.svg')) contentType = 'image/svg+xml';
    else if (filePath.endsWith('.webp')) contentType = 'image/webp';

    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  } catch (error) {
    res.writeHead(500);
    res.end('Server Error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`🚀 Server running at http://${HOST}:${PORT}`);
  console.log(`📁 Serving: ${DIST_DIR}`);
  console.log('Press Ctrl+C to stop');
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use`);
  } else {
    console.error(error);
  }
  process.exit(1);
});
