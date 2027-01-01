// The default share image (og.png), used by the homepage and any page without its own.
const path = require('path'); const { chromium } = require('playwright');
const fonts = path.join(__dirname, '../news-cover/fonts');
const ff = (fam, w, file, style = 'normal') => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${style};src:url(file://${fonts}/${file})}`;
const html = `<html><head><style>${ff('Newsreader',350,'newsreader-latin-400-normal.woff2')}${ff('Newsreader',300,'newsreader-latin-300-italic.woff2','italic')}${ff('DM Sans',400,'dm-sans-latin-400-normal.woff2')}${ff('DM Sans',500,'dm-sans-latin-500-normal.woff2')}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#F9F8F5;color:#120C08;font-family:'DM Sans',sans-serif;display:flex;flex-direction:column}
.main{flex:1;display:flex;padding:60px 64px 40px;gap:48px}.l{flex:1;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:12px;font-weight:500;font-size:32px}.m{width:46px;height:46px;border-radius:11px;background:#120C08;display:grid;place-items:center}
h1{font-family:'Newsreader',serif;font-weight:350;font-size:80px;line-height:1;letter-spacing:-.015em;margin-top:auto}h1 em{font-style:italic;font-weight:300;color:#FF740A}
p{font-size:24px;color:#666;margin-top:18px;line-height:1.35}
.r{width:360px;align-self:center;display:flex;flex-direction:column;gap:12px}
.c{background:#EDECE1;border-radius:14px;padding:16px 20px;font-size:21px;line-height:1.3}.c b{display:block;font-size:13px;letter-spacing:.12em;color:#FF740A;font-weight:500;margin-bottom:4px}
.bar{height:64px;background:#120C08;color:#F9F8F5;display:flex;justify-content:space-between;align-items:center;padding:0 64px;font-size:24px}</style></head><body>
<div class="main"><div class="l"><div class="brand"><div class="m"><svg width="32" height="32" viewBox="0 0 26 26"><path d="M6 7h14M13 7v13" stroke="#F9F8F5" stroke-width="3.4" fill="none"/></svg></div>tilo</div>
<h1>Get capital. Save money. <em>Every weekday.</em></h1><p>A free email for small business owners, every offer checked at the source.</p></div>
<div class="r"><div class="c"><b>CAPITAL</b>Grants, SBA loans and lenders, with the catch spelled out</div><div class="c"><b>SAVING</b>Fees, credits and deals worth your time</div><div class="c"><b>DO THIS</b>One clear action on every item</div></div></div>
<div class="bar"><span>heytilo.ai</span><span>Free, every weekday morning</span></div></body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } }); await p.setContent(html); await p.waitForTimeout(300);
  console.log(await p.evaluate(() => document.body.scrollHeight)); await p.screenshot({ path: path.join(__dirname, '../../og.png') }); await p.screenshot({ path: path.join(__dirname, '../../img/og/home.png') }); await b.close(); })();
