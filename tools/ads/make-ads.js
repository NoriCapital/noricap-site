// Makes the Tilo Meta ad images (feed 1080x1080 and story 1080x1920) into tools/ads/out/.
// Usage: node tools/ads/make-ads.js   (needs Playwright). Not published: tools/ is blocked in _redirects.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..', '..');
const fonts = path.join(root, 'tools', 'news-cover', 'fonts');
const out = path.join(__dirname, 'out');
fs.mkdirSync(out, { recursive: true });
const ff = (fam, w, file, style = 'normal') => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${style};src:url(file://${fonts}/${file})}`;
const fontCss = ff('Newsreader', 300, 'newsreader-latin-300-normal.woff2') + ff('Newsreader', 300, 'newsreader-latin-300-italic.woff2', 'italic') +
  ff('Newsreader', 400, 'newsreader-latin-400-normal.woff2') + ff('DM Sans', 400, 'dm-sans-latin-400-normal.woff2') + ff('DM Sans', 500, 'dm-sans-latin-500-normal.woff2');

const mark = (bg, fg) => `<div class="brand"><div class="m" style="background:${bg};color:${fg}">T</div>tilo</div>`;

// A: the free cash planner (lead magnet), owner photo
const planner = (w, h) => `
<img class="bgimg" src="data:image/webp;base64,${fs.readFileSync(path.join(root, 'img', 'photo-storefront.webp')).toString('base64')}"><div class="shade"></div>
<div class="wrap photo" style="position:relative">
  ${mark('#FFFFFF', '#120C08')}
  <div>
    <div class="k" style="color:#FF8A2E">Free download · Excel</div>
    <div class="h" style="color:#fff">See your cash<br>13 weeks <i>ahead.</i></div>
    <div class="s" style="color:rgba(255,255,255,.88)">A free cash planner for small business owners. Spot the tight week before it happens.</div>
    <div class="btn" style="background:#FF740A;color:#120C08">Get the free planner →</div>
  </div>
</div>`;

// B: the newsletter promise, stone panel with a mini issue card
const brief = (w, h) => `
<div class="wrap" style="background:#EDECE1;color:#120C08">
  ${mark('#120C08', '#F9F8F5')}
  <div>
    <div class="k" style="color:#B84E00">Free weekday email · 3-minute read</div>
    <div class="h">Find money.<br>Save money.<br><i>Keep it.</i></div>
    <div class="card">
      <div class="row"><b>Mon</b>Software deals</div>
      <div class="row"><b>Tue</b>Bank bonuses</div>
      <div class="row"><b>Wed</b>Business cards</div>
      <div class="row"><b>Thu</b>Grants</div>
      <div class="row"><b>Fri</b>Tax credits</div>
    </div>
    <div class="s">Who qualifies, the catch and the deadline. Every weekday.</div>
  </div>
</div>`;

// C: grants and deadlines angle, ink
const grants = (w, h) => `
<div class="wrap" style="background:#120C08;color:#F9F8F5">
  ${mark('#F9F8F5', '#120C08')}
  <div>
    <div class="k" style="color:#FF8A2E">For US small business owners</div>
    <div class="h">Grants, bonuses<br>and tax credits<br><i>you'd miss.</i></div>
    <div class="s" style="color:#CFC8BD">We read the fine print so you don't have to. A free email, every weekday morning.</div>
    <div class="btn" style="background:#FF740A;color:#120C08">Subscribe free →</div>
  </div>
</div>`;

const css = (w, h) => {
  const story = h > w;
  const pad = story ? 110 : 84;
  return `${fontCss}*{margin:0;box-sizing:border-box}body{width:${w}px;height:${h}px;font-family:'DM Sans'}
.wrap{width:${w}px;height:${h}px;padding:${story ? "260px 90px 300px" : pad + "px 84px"};display:flex;flex-direction:column;justify-content:space-between}
.brand{display:flex;align-items:center;gap:14px;font-family:Newsreader;font-size:46px;letter-spacing:-0.02em}
.photo .brand{color:#fff}.bgimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,12,8,.30) 0%,rgba(18,12,8,.50) 40%,rgba(18,12,8,.92) 100%)}
.m{width:50px;height:50px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:'DM Sans';font-weight:500;font-size:30px}
.k{font-size:${story ? 30 : 26}px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;margin-bottom:22px}
.h{font-family:Newsreader;font-weight:300;font-size:${story ? 128 : 104}px;line-height:.98;letter-spacing:-0.03em}
.h i{font-style:italic}
.s{font-size:${story ? 40 : 33}px;line-height:1.35;margin-top:${story ? 34 : 26}px;max-width:${story ? 880 : 860}px}
.btn{display:inline-block;margin-top:${story ? 50 : 36}px;padding:${story ? 30 : 24}px ${story ? 46 : 38}px;border-radius:16px;font-size:${story ? 40 : 34}px;font-weight:500}
.card{margin-top:${story ? 44 : 30}px;background:#fff;border:2px solid #D8D1C0;border-radius:20px;padding:${story ? 26 : 18}px ${story ? 34 : 28}px;max-width:${story ? 900 : 620}px}
.row{display:flex;gap:22px;font-size:${story ? 38 : 28}px;padding:${story ? 12 : 7}px 0;border-bottom:1px solid #E3DDCF}
.row:last-child{border-bottom:0}.row b{font-family:'DM Sans';font-weight:500;color:#B84E00;width:${story ? 90 : 70}px}`;
};

(async () => {
  const b = await chromium.launch();
  const sizes = [['feed', 1080, 1080], ['story', 1080, 1920]];
  const ads = [['a-cash-planner', planner], ['b-money-brief', brief], ['c-grants', grants]];
  for (const [name, fn] of ads) for (const [s, w, h] of sizes) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css(w, h)}</style></head><body>${fn(w, h)}</body></html>`, { waitUntil: 'load' });
    await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))); });
    const f = path.join(out, `tilo-ad-${name}-${s}.jpg`);
    await p.screenshot({ path: f, type: 'jpeg', quality: 90 });
    await p.close();
    console.log(f);
  }
  await b.close();
})();
