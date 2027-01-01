// Gives every public page its own share image (what X, Facebook and LinkedIn show for a link),
// built from the page's own headline, and points og:image / twitter:image at it.
//   node tools/og/make-og.js          (needs Playwright)
// Pages with a hand-made image (capital guide) and the legal pages keep theirs.
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const root = path.join(__dirname, '../..');
const fonts = path.join(__dirname, '../news-cover/fonts');
const ff = (fam, w, file, style = 'normal') => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${style};src:url(file://${fonts}/${file})}`;
const SKIP = new Set(['/', '/guides/small-business-capital-guide.html', '/privacy.html', '/terms.html']);
const decode = (s) => s.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '’').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const locs = [...fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/heytilo\.ai([^<]*)<\/loc>/g)].map((m) => m[1]);
const fileFor = (loc) => path.join(root, loc.endsWith('/') ? `${loc}index.html` : loc);
const slugFor = (loc) => (loc.replace(/^\/|\.html$/g, '').replace(/\/$/, '') || 'home').replace(/\//g, '-');

function labelFor(loc, html) {
  if (loc.startsWith('/calculators/') && loc !== '/calculators/') return 'Free calculator';
  if (loc.startsWith('/guides/') && loc !== '/guides/') return 'Guide for owners';
  const m = html.match(/class="(?:label|eyebrow|kicker)"[^>]*>(.*?)</);
  return m ? decode(m[1]) : 'Tilo';
}
const card = (label, title) => `<html><head><style>${ff('Newsreader',350,'newsreader-latin-400-normal.woff2')}${ff('DM Sans',400,'dm-sans-latin-400-normal.woff2')}${ff('DM Sans',500,'dm-sans-latin-500-normal.woff2')}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#F9F8F5;color:#120C08;font-family:'DM Sans',sans-serif;display:flex;overflow:hidden}
.l{flex:1;padding:56px 60px;display:flex;flex-direction:column}.brand{display:flex;align-items:center;gap:12px;font-weight:500;font-size:30px}
.m{width:44px;height:44px;border-radius:11px;background:#120C08;display:grid;place-items:center}
.k{margin-top:auto;font-size:19px;letter-spacing:.12em;text-transform:uppercase;color:#FF740A;font-weight:500}
h1{font-family:'Newsreader',serif;font-weight:350;line-height:1.04;letter-spacing:-.01em;margin:16px 0 0;text-wrap:balance}
.f{margin-top:30px;padding-top:18px;border-top:1px solid #D8D1C0;font-size:20px;color:#666;display:flex;justify-content:space-between}
.r{width:250px;background:#EDECE1;border-left:1px solid #E3DDCF;display:flex;align-items:flex-end;justify-content:center;padding-bottom:60px}
.bar{width:26px;border-radius:6px 6px 0 0;background:#120C08;margin:0 7px}.bar.o{background:#FF740A}</style></head><body>
<div class="l"><div class="brand"><div class="m"><svg width="30" height="30" viewBox="0 0 26 26"><path d="M6 7h14M13 7v13" stroke="#F9F8F5" stroke-width="3.4" fill="none"/></svg></div>tilo</div>
<div class="k">${esc(label)}</div><h1 id="t">${esc(title)}</h1><div class="f"><span>Plain English, sources checked</span><span>heytilo.ai</span></div></div>
<div class="r"><div class="bar" style="height:90px"></div><div class="bar" style="height:150px"></div><div class="bar" style="height:120px"></div><div class="bar o" style="height:210px"></div></div></body></html>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  let n = 0;
  for (const loc of locs) {
    if (SKIP.has(loc)) continue;
    const file = fileFor(loc); if (!fs.existsSync(file)) { console.log('missing', loc); continue; }
    let html = fs.readFileSync(file, 'utf8');
    const h = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/); if (!h) { console.log('no h1', loc); continue; }
    const title = decode(h[1]).replace(/\.$/, '');
    await p.setContent(card(labelFor(loc, html), title)); await p.waitForTimeout(150);
    // Fit the headline: largest size (68 down to 40) that keeps the card within 630px.
    await p.evaluate(() => { const t = document.getElementById('t'); for (let s = 68; s >= 40; s -= 2) { t.style.fontSize = s + 'px'; if (document.body.scrollHeight <= 630 && document.querySelector('.l').scrollHeight <= 630) break; } });
    const slug = slugFor(loc); const img = `https://heytilo.ai/img/og/${slug}.png`;
    await p.screenshot({ path: path.join(root, 'img/og', `${slug}.png`) });
    html = html.replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${img}$2`);
    if (/<meta name="twitter:image"/.test(html)) html = html.replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${img}$2`);
    else html = html.replace(/(<meta property="og:image" content="[^"]*">)/, `$1\n<meta name="twitter:image" content="${img}">`);
    if (!/<meta name="twitter:card"/.test(html)) html = html.replace(/(<meta name="twitter:image")/, '<meta name="twitter:card" content="summary_large_image">\n$1');
    fs.writeFileSync(file, html); n++;
  }
  await b.close(); console.log('pages updated', n);
})();
