// Serves the game, keeps anonymous daily totals, and shows them on a private /stats page.
// Nothing about a visitor is stored: no cookies, no addresses, no nicknames.
import { DurableObject } from 'cloudflare:workers';

const EVENTS = ['open', 'arrive', 'start', 'dare', 'out', 'finish', 'studio', 'share'];
const VENUES = ['coffee', 'street', 'bar', 'cinema', 'talkshow', 'laundry', 'train', 'moon'];
const LANGS = ['en', 'zh', 'tw', 'ja', 'ko', 'es', 'fr', 'pt', 'hi', 'ar'];
const SHARES = ['Copy link', 'Save picture', 'Save clip', 'Facebook', 'X', 'Threads', 'WhatsApp', 'LINE', 'Telegram', 'Weibo', 'Reddit', 'WeChat', 'RED', 'Instagram', 'TikTok', 'Douyin', 'KakaoTalk', '微博'];

export class Tally extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS t(day TEXT, len INT, e TEXT, k TEXT, l TEXT, n INT, PRIMARY KEY(day,len,e,k,l))');
  }
  add(day, len, e, k, l) {
    this.ctx.storage.sql.exec('INSERT INTO t VALUES(?,?,?,?,?,1) ON CONFLICT DO UPDATE SET n=n+1', day, len, e, k, l);
  }
  rows() { return this.ctx.storage.sql.exec('SELECT * FROM t').toArray(); }
}

const today = () => new Date().toISOString().slice(0, 10);
const tally = env => env.TALLY.get(env.TALLY.idFromName('all'));

function clean(d) {
  const len = d?.n === 5 ? 5 : 20, e = d?.e, l = LANGS.includes(d?.l) ? d.l : 'en', v = String(d?.k ?? '');
  if (!EVENTS.includes(e)) return null;
  let k = '';
  if (e === 'start') k = VENUES.includes(v) ? v : '';
  if (e === 'share') k = SHARES.includes(v) ? v : 'Other';
  if (e === 'out') { const q = parseInt(v, 10); if (!(q >= 1 && q <= len)) return null; k = String(q); }
  return [len, e, k, l];
}

const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
function stats(rows, len) {
  const r = rows.filter(x => x.len === len), sum = (e, f = () => 1) => r.filter(x => x.e === e && f(x)).reduce((a, x) => a + x.n, 0);
  const by = (e, key) => { const m = {}; r.filter(x => x.e === e).forEach(x => m[x[key]] = (m[x[key]] || 0) + x.n); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const start = sum('start'), done = sum('finish'), share = sum('share'), arrive = sum('arrive'), dare = sum('dare'), pc = (a, b) => b ? Math.round(a / b * 100) + '%' : 'no data yet';
  const bars = (list) => { const m = Math.max(1, ...list.map(x => x[1])); return list.length ? list.map(([k, n]) => `<div class="b"><span>${esc(k || 'unknown')}</span><i style="width:${n / m * 60}%"></i><b>${n}</b></div>`).join('') : '<p>No data yet</p>'; };
  const outs = Array.from({ length: len }, (_, i) => ['Q' + (i + 1), sum('out', x => x.k === String(i + 1))]);
  const days = {}; r.filter(x => x.e === 'start').forEach(x => days[x.day] = (days[x.day] || 0) + x.n);
  return `<h2>${len === 20 ? 'Full game, 20 questions' : 'Quick game, 5 questions'}</h2><div class="k"><p><b>${start}</b>runs started</p><p><b>${pc(done, start)}</b>finished (${done})</p><p><b>${pc(share, start)}</b>share taps per run (${share})</p><p><b>${arrive}</b>challenge links opened</p><p><b>${dare}</b>challenges played</p></div>
<div class="g"><section><h3>Where players go out</h3>${bars(outs)}</section><section><h3>Runs by day</h3>${bars(Object.entries(days).sort().slice(-14))}<h3>Venues</h3>${bars(by('start', 'k'))}</section><section><h3>Share buttons</h3>${bars(by('share', 'k'))}<h3>Languages</h3>${bars(by('start', 'l'))}</section></div>`;
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === '/e') {
      if (req.method !== 'POST' || Number(req.headers.get('content-length') || 0) > 300) return new Response(null, { status: 400 });
      let c = null; try { c = clean(JSON.parse(await req.text())); } catch {}
      if (!c) return new Response(null, { status: 400 });
      await tally(env).add(today(), ...c);
      return new Response(null, { status: 204 });
    }
    if (u.pathname === '/stats') {
      if (!env.STATS_KEY) return new Response('Add a secret named STATS_KEY in the Cloudflare dashboard, then open /stats?key=your-key', { status: 403 });
      if (u.searchParams.get('key') !== env.STATS_KEY) return new Response('Wrong key', { status: 403 });
      const rows = await tally(env).rows();
      return new Response(`<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Smart Casual numbers</title><style>body{margin:0;padding:32px max(5vw,16px);background:#f4b52a;color:#16120f;font:16px/1.4 system-ui}h1{font-size:34px;margin:0}h2{margin:34px 0 12px}h3{margin:0 0 8px;font-size:16px}h3~h3{margin-top:20px}.k{display:flex;flex-wrap:wrap;gap:12px}.k p,section{background:#fffdf7;border:4px solid #16120f;border-radius:18px;padding:14px 18px;margin:0}.k b{display:block;font-size:34px;line-height:1.1}.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:12px;margin-top:12px}.b{display:flex;align-items:center;gap:8px;font-size:14px;padding:2px 0}.b span{width:92px}.b i{height:12px;background:#1f3be0;border-radius:3px;min-width:2px}</style><h1>Smart Casual</h1><p>Totals since launch, days in UTC. A person who plays twice counts twice.</p>${stats(rows, 20)}${stats(rows, 5)}`, { headers: { 'content-type': 'text/html;charset=utf-8', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' } });
    }
    // Social apps need a full address for the preview picture.
    const res = await env.ASSETS.fetch(req);
    if (!(res.headers.get('content-type') || '').includes('text/html')) return res;
    return new HTMLRewriter().on('meta[property="og:image"]', { element(e) { e.setAttribute('content', u.origin + '/share.png'); } }).transform(res);
  }
};
