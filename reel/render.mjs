// Renders the reel: serves the page, seeks the GSAP timeline frame by frame, and encodes with ffmpeg.
//   node render.mjs                 full render to out/devax-reel.mp4 (+ out/devax-reel-vscode.mp4)
//   node render.mjs --stills 4,12   PNG stills to ../.tmp/reel/stills
//   node render.mjs --from 30 --to 40   render a slice (for previews)
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile, rm } from 'node:fs/promises';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';
import ffmpeg from 'ffmpeg-static';
import { renderAudio } from './audio.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const tmp = join(root, '.tmp', 'reel');
const outDir = join(here, 'out');
const args = process.argv.slice(2);
const arg = (k) => {
  const i = args.indexOf(k);
  return i >= 0 ? args[i + 1] : undefined;
};

const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  try {
    const path = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!path.startsWith(root)) throw new Error('outside root');
    const body = await readFile(path);
    res.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/reel/index.html`;

const browser = await chromium.launch({ channel: 'msedge-dev' });
async function openPage() {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('pageerror:', e.message));
  await page.goto(url);
  await page.evaluate(() => window.__ready);
  return page;
}

const run = (cmd, a, input) =>
  new Promise((ok, fail) => {
    const p = spawn(cmd, a, { stdio: [input ? 'pipe' : 'ignore', 'inherit', 'inherit'] });
    p.on('exit', (c) => (c === 0 ? ok() : fail(new Error(`${cmd} exited ${c}`))));
    if (input) input(p.stdin);
  });

const probe = await openPage();
const meta = await probe.evaluate(() => window.__meta);
await mkdir(tmp, { recursive: true });
await writeFile(join(tmp, 'cues.json'), JSON.stringify(meta, null, 2));

if (args.includes('--stills')) {
  const times = arg('--stills').split(',').map(Number);
  await mkdir(join(tmp, 'stills'), { recursive: true });
  for (const t of times) {
    await probe.evaluate((t) => window.__seek(t), t);
    await probe.screenshot({ path: join(tmp, 'stills', `t${t.toFixed(2).padStart(5, '0')}.png`) });
  }
  console.log(`stills → ${join(tmp, 'stills')}`);
} else {
  const fps = meta.fps;
  const from = Number(arg('--from') ?? 0);
  const to = Number(arg('--to') ?? meta.duration);
  const first = Math.round(from * fps);
  const last = Math.round(to * fps);
  const total = last - first;
  const workers = Number(arg('--workers') ?? 6);
  const framesDir = join(tmp, 'frames');
  await rm(framesDir, { recursive: true, force: true });
  await mkdir(framesDir, { recursive: true });

  const wav = join(tmp, 'soundtrack.wav');
  await renderAudio(meta, wav);

  const started = Date.now();
  let done = 0;
  const chunk = Math.ceil(total / workers);
  await Promise.all(
    Array.from({ length: workers }, async (_, w) => {
      const page = w === 0 ? probe : await openPage();
      const a = first + w * chunk;
      const b = Math.min(last, a + chunk);
      // Seek forward from zero so every tween initialises in order.
      for (let s = 0; s < a / fps; s += 5) await page.evaluate((t) => window.__seek(t), s);
      for (let f = a; f < b; f++) {
        await page.evaluate((t) => window.__seek(t), f / fps);
        await page.screenshot({ path: join(framesDir, `f${String(f - first).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 96 });
        if (++done % 150 === 0) {
          const s = (Date.now() - started) / 1000;
          console.log(`${done}/${total} frames · ${s.toFixed(0)}s elapsed · ~${((s / done) * (total - done)).toFixed(0)}s left`);
        }
      }
    }),
  );

  // Two-pass loudness normalisation to -14 LUFS integrated, -1.5 dBTP.
  const measured = await new Promise((ok, fail) => {
    let err = '';
    const p = spawn(ffmpeg, ['-hide_banner', '-i', wav, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-']);
    p.stderr.on('data', (d) => (err += d));
    p.on('exit', (c) => (c === 0 ? ok(JSON.parse(err.slice(err.lastIndexOf('{')))) : fail(new Error('loudnorm measure failed'))));
  });
  const ln = `loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${measured.input_i}:measured_TP=${measured.input_tp}:measured_LRA=${measured.input_lra}:measured_thresh=${measured.input_thresh}:offset=${measured.target_offset}:linear=true`;
  console.log(`loudness: ${measured.input_i} LUFS in → -14 LUFS out`);

  await mkdir(outDir, { recursive: true });
  const name = from === 0 && to === meta.duration ? 'devax-reel.mp4' : `slice-${from}-${to}.mp4`;
  const out = join(outDir, name);
  await run(ffmpeg, [
    '-y', '-loglevel', 'error',
    '-framerate', String(fps), '-i', join(framesDir, 'f%05d.jpg'),
    '-ss', String(from), '-t', String(to - from), '-i', wav,
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '15', '-pix_fmt', 'yuv420p', '-tune', 'animation',
    '-af', ln, '-ar', '48000', '-c:a', process.platform === 'darwin' ? 'aac_at' : 'aac', '-b:a', '256k',
    '-movflags', '+faststart', '-shortest', out,
  ]);
  console.log(`video → ${out}`);

  // VS Code can't decode AAC, and macOS/QuickTime doesn't read MP3 inside MP4, so no single file plays with
  // sound everywhere. Ship the standard AAC file for sharing, plus an MP3-audio copy that plays in VS Code.
  const preview = out.replace(/\.mp4$/, '-vscode.mp4');
  await run(ffmpeg, [
    '-y', '-loglevel', 'error',
    '-i', out, '-ss', String(from), '-t', String(to - from), '-i', wav,
    '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
    '-af', ln, '-ar', '48000', '-c:a', 'libmp3lame', '-b:a', '256k',
    '-movflags', '+faststart', '-shortest', preview,
  ]);
  console.log(`video (plays with sound in VS Code) → ${preview}`);

  // The homepage hero embeds a lighter encode, with the undecided "Does it hurt or help?" card as its poster.
  if (name === 'devax-reel.mp4') {
    const site = join(root, 'public');
    await run(ffmpeg, [
      '-y', '-loglevel', 'error', '-i', out,
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-tune', 'animation', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', join(site, 'devax-reel.mp4'),
    ]);
    await run(ffmpeg, ['-y', '-loglevel', 'error', '-ss', '38', '-i', out, '-frames:v', '1', '-vf', 'scale=1280:-1', '-q:v', '3', join(site, 'devax-reel-poster.jpg')]);
    console.log(`site copy → ${join(site, 'devax-reel.mp4')} (+ poster)`);
  }
}

await browser.close();
server.close();
