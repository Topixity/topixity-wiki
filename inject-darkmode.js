// Topixity Wiki — build utáni lépés (a watch.js és az `npm run build` hívja a honkit build után).
// 2026-12-01 óta a wiki a „Papagáj” témával megy (_layouts/website/page.html + styles/tema/):
// a sablon teljes oldalt ad, ezért a régi GitBook-téma szkriptjeit (theme-toggle, chrome, mobile…)
// már NEM injektáljuk. Ez a fájl:
//   1. a styles/tema/wiki.css és wiki.js URL-jébe az md5-öt teszi (?v=…) — Cloudflare cache-frissítés;
//   2. megírja a kereső indexét: _book/styles/tema/kereso.json (a téma saját keresője ebből dolgozik);
//   3. a régi /test/ teszt-változat helyére egy átirányítót tesz;
//   4. megírja a „Hoppá” 404-oldalt.
// A régi változat: inject-darkmode.js.bak.* a volume-ban.
// FIGYELEM: a volume gyökerébe (a figyelt forrásba) tömegesen írni TILOS — a watch.js chokidarja
// ettől GB-okra nő és a konténer meghal (mérve 2026-12-01). Sok fájl csak a _book/ vagy node_modules/ alá.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const BOOK = path.resolve(__dirname, '_book');
if (!fs.existsSync(BOOK)) { console.error('[inject] _book missing'); process.exit(0); }

// --- 1. cache-bust -----------------------------------------------------------
const ver = {};
for (const f of ['wiki.css', 'wiki.js']) {
  const p = path.resolve(__dirname, 'styles/tema', f);
  ver[f] = fs.existsSync(p) ? crypto.createHash('md5').update(fs.readFileSync(p)).digest('hex').slice(0, 8) : Date.now().toString(36);
}
const BUST_RE = /(styles\/tema\/(wiki\.css|wiki\.js))\?v=[^"]*/g;

// --- 2. kereső-index ---------------------------------------------------------
const ent = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'").replace(/&rarr;/g, '→');
const strip = (s) => ent(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const idx = [];

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (dir === BOOK && (e.name === 'test' || e.name === 'gitbook' || e.name === 'styles')) continue;
      walk(full);
    } else if (e.isFile() && full.endsWith('.html')) page(full);
  }
}

function page(file) {
  let src = fs.readFileSync(file, 'utf8');
  const out = src.replace(BUST_RE, (m, p1, f) => p1 + '?v=' + ver[f]);
  if (out !== src) { fs.writeFileSync(file, out); src = out; }
  const m = src.match(/<article class="md">([\s\S]*?)<\/article>/);
  if (!m) return;
  const rel = path.relative(BOOK, file).split(path.sep).join('/');
  if (rel === '404.html') return;
  let body = m[1];
  const t = body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const title = t ? strip(t[1]) : rel;
  const heads = (body.match(/<h[23][^>]*>[\s\S]*?<\/h[23]>/g) || []).map(strip).join(' ');
  body = body.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, ' ')
    .replace(/<span class="adv-en">[\s\S]*?<\/span>/g, ' ')
    .replace(/<div class="tx-pills">[\s\S]*?<\/div>/g, ' ')
    .replace(/<h1[^>]*>[\s\S]*?<\/h1>/, ' ');
  const hol = rel.startsWith('szerver/smp/') ? 'SMP' : rel.startsWith('szerver/pvp/') ? 'PVP' : 'Általános';
  idx.push({ t: title, u: rel, s: hol, h: heads, x: strip(body).slice(0, 6000) });
}

walk(BOOK);
idx.sort((a, b) => a.u.localeCompare(b.u));
fs.mkdirSync(path.join(BOOK, 'styles/tema'), { recursive: true });
fs.writeFileSync(path.join(BOOK, 'styles/tema/kereso.json'), JSON.stringify(idx));
console.log('[inject] kereso.json:', idx.length, 'oldal; verziók:', ver);

// --- 3. a régi /test/ helyén átirányító ---------------------------------------
fs.rmSync(path.join(BOOK, 'test'), { recursive: true, force: true });
fs.mkdirSync(path.join(BOOK, 'test'), { recursive: true });
fs.writeFileSync(path.join(BOOK, 'test', 'index.html'),
  '<!DOCTYPE html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/"><link rel="canonical" href="/"><title>Topixity Wiki</title><a href="/">Topixity Wiki</a>');

// --- 4. „Hoppá” 404 ------------------------------------------------------------
function writeNotFound() {
  const LOGO_P = path.resolve(__dirname, 'styles/topixity-logo.png');
  const LOGO_V = fs.existsSync(LOGO_P) ? crypto.createHash('md5').update(fs.readFileSync(LOGO_P)).digest('hex').slice(0, 8) : Date.now().toString(36);
  const html = `<!DOCTYPE html>
<html lang="hu" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Hoppá! &middot; Topixity Wiki</title>
<link rel="icon" type="image/png" href="/styles/topixity-logo.png?v=${LOGO_V}">
<script>
(function(){try{var t=localStorage.getItem('tx-wiki-theme');
if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}
document.documentElement.setAttribute('data-theme',t);}catch(e){}})();
</script>
<style>
:root{
  --tx-brand:#10B981; --tx-brand-dark:#34d399;
  --bg:#2a2d34; --bg-soft:#353841; --border:#454953;
  --text:#e6e8eb; --text-soft:#b3b8c1; --text-muted:#82878f;
}
[data-theme="light"]{
  --bg:#f7f9fc; --bg-soft:#ffffff; --border:#e3e8ee;
  --text:#1a1d23; --text-soft:#5a6068; --text-muted:#8a8f95;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
  background:var(--bg); color:var(--text);
  display:flex; align-items:center; justify-content:center;
  padding:32px; min-height:100vh; text-align:center;
  -webkit-font-smoothing:antialiased;
}
.card{position:relative; max-width:520px; width:100%}
.ghost{
  font-size:clamp(110px,26vw,200px); font-weight:800; line-height:1;
  letter-spacing:-.04em; color:transparent;
  background:linear-gradient(135deg,var(--tx-brand),var(--tx-brand-dark));
  -webkit-background-clip:text; background-clip:text;
  opacity:.16; user-select:none;
}
.logo{width:64px;height:64px;margin:-24px auto 18px;display:block;border-radius:14px}
h1{font-size:clamp(28px,7vw,40px); font-weight:800; letter-spacing:-.02em; margin-bottom:12px}
h1 .em{color:var(--tx-brand-dark)}
p{color:var(--text-soft); font-size:16px; line-height:1.6; margin:0 auto 28px; max-width:420px}
.btn{
  display:inline-flex; align-items:center; gap:8px;
  background:var(--tx-brand); color:#06281c; font-weight:700; font-size:15px;
  text-decoration:none; padding:13px 26px; border-radius:10px;
  transition:transform .12s ease, box-shadow .12s ease, background .12s ease;
  box-shadow:0 6px 20px -6px rgba(16,185,129,.5);
}
.btn:hover{transform:translateY(-2px); background:var(--tx-brand-dark); box-shadow:0 10px 26px -6px rgba(16,185,129,.6)}
.btn:active{transform:translateY(0)}
.hint{margin-top:22px; font-size:13px; color:var(--text-muted)}
.hint a{color:var(--text-soft); text-decoration:none; border-bottom:1px dotted var(--border)}
.hint a:hover{color:var(--tx-brand-dark)}
</style>
</head>
<body>
<main class="card">
  <div class="ghost">404</div>
  <img class="logo" src="/styles/topixity-logo.png?v=${LOGO_V}" alt="Topixity">
  <h1><span class="em">Hoppá!</span> Ez az oldal nem létezik</h1>
  <p>Úgy tűnik elírtad a címet, vagy az oldalt áthelyeztük. Semmi gond &ndash; visszavezetünk a főoldalra.</p>
  <a class="btn" href="/">&#8592;&nbsp;Vissza a főoldalra</a>
</main>
</body>
</html>
`;
  fs.writeFileSync(path.join(BOOK, '404.html'), html);
  console.log('[inject] wrote 404.html (Hoppá page)');
}

writeNotFound();
