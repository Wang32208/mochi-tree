// 极简静态服务器：把 E:\QQAI\mochi-tree 发布到 http://<host>:<port>
// 用法： node serve.mjs [端口] [监听地址]
//   默认        -> 127.0.0.1:8080（仅本机）
//   内网访问    -> node serve.mjs 8080 0.0.0.0
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const ROOT = path.resolve('E:/QQAI/mochi-tree');
const PORT = Number(process.argv[2] || 8080);
const HOST = process.argv[3] || '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.wasm': 'application/wasm',
  '.data': 'application/octet-stream',
  '.tflite': 'application/octet-stream',
  '.bin': 'application/octet-stream',
  '.md': 'text/markdown; charset=utf-8',
};

const server = http.createServer((req, res) => {
  try {
    let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (rel === '/') rel = '/index.html';
    const file = path.join(ROOT, rel);
    if (!file.startsWith(ROOT)) { res.writeHead(403).end('forbidden'); return; }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('404 ' + rel);
      return;
    }
    const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
    const stat = fs.statSync(file);
    res.writeHead(200, {
      'content-type': type,
      'content-length': stat.size,
      'cache-control': 'no-cache',
    });
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    res.writeHead(500).end('500 ' + e.message);
  }
});

function lanAddresses() {
  const out = [];
  for (const [name, addrs] of Object.entries(os.networkInterfaces())) {
    for (const a of addrs || []) {
      if (a.family === 'IPv4' && !a.internal) out.push({ name, address: a.address });
    }
  }
  return out;
}

server.listen(PORT, HOST, () => {
  console.log('MochiTree started on ' + HOST + ':' + PORT);
  console.log('  local: http://127.0.0.1:' + PORT + '/');
  if (HOST === '0.0.0.0') {
    for (const { name, address } of lanAddresses()) {
      console.log('  lan:   http://' + address + ':' + PORT + '/   (' + name + ')');
    }
  }
  console.log('  root = ' + ROOT);
});
