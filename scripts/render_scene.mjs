#!/usr/bin/env node
/**
 * Zero-dependency deterministic HTML5 Canvas -> MP4 renderer using headless Chrome CDP + ffmpeg.
 *
 * Usage:
 *   node scripts/render_scene.mjs problems/0032-longest-valid-parentheses
 *   node scripts/render_scene.mjs problems/0032-longest-valid-parentheses --preview
 *   node scripts/render_scene.mjs --all
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const PROBLEMS_DIR = path.join(ROOT, 'problems');
const RENDERS_DIR = path.join(ROOT, 'renders');
const PREVIEWS_DIR = path.join(RENDERS_DIR, 'previews');
const CHROME_BIN = fs.existsSync('/usr/bin/google-chrome')
  ? '/usr/bin/google-chrome'
  : 'google-chrome';

const WIDTH = 1920;
const HEIGHT = 1080;
const FPS = 30;

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.listen(0, '127.0.0.1', () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
    srv.on('error', reject);
  });
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForEndpoint(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch {
      // retry
    }
    await sleep(150);
  }
  throw new Error(`Timed out waiting for Chrome DevTools at ${url}`);
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.ws.addEventListener('message', (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }

  ready() {
    return new Promise((resolve, reject) => {
      if (this.ws.readyState === WebSocket.OPEN) return resolve();
      this.ws.addEventListener('open', () => resolve(), { once: true });
      this.ws.addEventListener('error', (e) => reject(e), { once: true });
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(
        res.exceptionDetails.exception?.description ||
          res.exceptionDetails.text ||
          'Evaluation error'
      );
    }
    return res.result?.value;
  }

  close() {
    try {
      this.ws.close();
    } catch {
      // ignore
    }
  }
}

async function launchChrome(port) {
  const userDataDir = `/tmp/dsa-chrome-${port}-${process.pid}`;
  fs.mkdirSync(userDataDir, { recursive: true });
  const args = [
    '--headless=new',
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu',
    '--disable-extensions',
    '--allow-file-access-from-files',
    `--window-size=${WIDTH},${HEIGHT}`,
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    'about:blank',
  ];
  const proc = spawn(CHROME_BIN, args, { stdio: 'ignore' });
  const cleanup = () => {
    try {
      proc.kill('SIGKILL');
    } catch {
      // ignore
    }
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore
    }
  };
  await waitForEndpoint(`http://127.0.0.1:${port}/json/version`);
  return { proc, cleanup };
}

async function openPage(port, htmlPath) {
  const targetUrl = pathToFileURL(htmlPath).href;
  const res = await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(targetUrl)}`, {
    method: 'PUT',
  });
  const target = await res.json();
  const cdp = new CDPClient(target.webSocketDebuggerUrl);
  await cdp.ready();
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  // Wait for window.__SCENE_READY === true
  const start = Date.now();
  while (Date.now() - start < 15000) {
    const ready = await cdp.eval('Boolean(window.__SCENE_READY && typeof window.renderFrame === "function")');
    if (ready) break;
    await sleep(80);
  }
  const ok = await cdp.eval('Boolean(window.__SCENE_READY && typeof window.renderFrame === "function")');
  if (!ok) throw new Error(`Scene failed to initialize: ${htmlPath}`);
  return cdp;
}

function startFfmpeg(outPath, fps) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const args = [
    '-y',
    '-loglevel', 'error',
    '-f', 'image2pipe',
    '-c:v', 'png',
    '-framerate', String(fps),
    '-i', '-',
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '20',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    outPath,
  ];
  return spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
}

function writeBuffer(stream, buf) {
  return new Promise((resolve, reject) => {
    const onError = (err) => reject(err);
    const onDrain = () => {
      stream.removeListener('error', onError);
      resolve();
    };
    if (!stream.write(buf)) {
      stream.once('error', onError);
      stream.once('drain', onDrain);
    } else {
      resolve();
    }
  });
}

async function renderProblem(port, problemDir, { previewOnly = false, fps = FPS } = {}) {
  const folderName = path.basename(problemDir);
  const htmlPath = path.join(problemDir, 'scene', 'index.html');
  if (!fs.existsSync(htmlPath)) {
    throw new Error(`Missing scene file: ${htmlPath}`);
  }

  const cdp = await openPage(port, htmlPath);
  try {
    const duration = Number(await cdp.eval('window.SCENE_DURATION || 24'));
    const previewTime = Number(await cdp.eval('window.PREVIEW_TIME ?? (window.SCENE_DURATION * 0.55)'));

    fs.mkdirSync(PREVIEWS_DIR, { recursive: true });
    const previewPath = path.join(PREVIEWS_DIR, `${folderName}.png`);
    const previewData = await cdp.eval(`(function(){ window.renderFrame(${previewTime}); return document.getElementById('stage').toDataURL('image/png'); })()`);
    fs.writeFileSync(previewPath, Buffer.from(previewData.split(',')[1], 'base64'));

    if (previewOnly) {
      console.log(`PREVIEW ${folderName} (t=${previewTime.toFixed(1)}s) -> ${path.relative(ROOT, previewPath)}`);
      return;
    }

    const totalFrames = Math.ceil(duration * fps);
    const outPath = path.join(RENDERS_DIR, `${folderName}.mp4`);
    const ff = startFfmpeg(outPath, fps);
    ff.stdin.setMaxListeners(50);
    const ffDone = new Promise((resolve, reject) => {
      ff.on('close', (code) => {
        if (code === 0) resolve();
        else reject(new Error(`ffmpeg exited with code ${code}`));
      });
      ff.on('error', reject);
    });

    const t0 = Date.now();
    for (let i = 0; i < totalFrames; i++) {
      const t = i / fps;
      const dataUrl = await cdp.eval(`(function(){ window.renderFrame(${t.toFixed(5)}); return document.getElementById('stage').toDataURL('image/png'); })()`);
      const png = Buffer.from(dataUrl.split(',')[1], 'base64');
      await writeBuffer(ff.stdin, png);
    }
    ff.stdin.end();
    await ffDone;
    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    const mb = (fs.statSync(outPath).size / (1024 * 1024)).toFixed(2);
    console.log(`RENDERED ${folderName}.mp4 | ${duration.toFixed(1)}s | ${totalFrames}f | ${mb} MB | ${elapsed}s`);
  } finally {
    cdp.close();
  }
}

async function main() {
  const args = process.argv.slice(2);
  const previewOnly = args.includes('--preview');
  const allFlag = args.includes('--all');
  const targets = [];

  if (allFlag) {
    for (const name of fs.readdirSync(PROBLEMS_DIR).sort()) {
      const full = path.join(PROBLEMS_DIR, name);
      if (fs.existsSync(path.join(full, 'scene', 'index.html'))) {
        targets.push(full);
      }
    }
  } else {
    for (const a of args) {
      if (a.startsWith('--')) continue;
      const full = path.isAbsolute(a) ? a : path.join(ROOT, a);
      targets.push(full);
    }
  }

  if (targets.length === 0) {
    console.error('Usage: node scripts/render_scene.mjs <problem-dir> [--preview] | --all [--preview]');
    process.exit(1);
  }

  const port = await getFreePort();
  const { cleanup } = await launchChrome(port);
  try {
    for (const dir of targets) {
      await renderProblem(port, dir, { previewOnly });
    }
  } finally {
    cleanup();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
