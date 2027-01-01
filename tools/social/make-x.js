// Wide versions of the social images for X (posted from Chrome by screenshot, so the aspect
// matches the browser viewport, 1110x783). node tools/social/make-x.js
const path = require('path'); const fs = require('fs'); const { chromium } = require('playwright');
const W = 1554, H = 1096; const root = path.join(__dirname, '../..');
const fonts = path.join(__dirname, '../news-cover/fonts');
const ff = (fam, w, file, style = 'normal') => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${style};src:url(file://${fonts}/${file})}`;
const uri = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const pairs = [
  ['Factor rate', 'APR', 'A 1.35 factor on $50,000 means you repay $67,500. Paid daily over 9 months, that works out to about 84% APR.'],
  ['Markup', 'Margin', 'Buy for $60, sell for $100. Markup is $40 ÷ $60 = 67%. Margin is $40 ÷ $100 = 40%.'],
  ['Profit', 'Cash', 'Profit is sales minus costs on paper. Cash is what is in the bank. A profitable month can still run short if customers pay late.'],
  ['Line of credit', 'Term loan', 'A line: draw what you need, pay interest on what you use. A term loan: one lump sum, fixed payments, for one big purchase.'],
  ['Gross profit', 'Net profit', 'Gross: sales minus the cost of what you sold. Net: what is left after rent, payroll and every other cost too.'],
  ['Grant', 'Forgivable loan', 'A grant is never repaid. A forgivable loan must be repaid unless you meet its conditions. The SBA does not give grants to start or grow a business.'],
];
const css = `${ff('Newsreader',350,'newsreader-latin-400-normal.woff2')}${ff('Newsreader',300,'newsreader-latin-300-italic.woff2','italic')}${ff('DM Sans',400,'dm-sans-latin-400-normal.woff2')}${ff('DM Sans',500,'dm-sans-latin-500-normal.woff2')}
*{box-sizing:border-box;margin:0}body{width:${W}px;height:${H}px;background:#F9F8F5;color:#120C08;font-family:'DM Sans',sans-serif;overflow:hidden}`;
const logo = `<div style="display:flex;align-items:center;gap:12px;font-weight:500;font-size:30px"><div style="width:44px;height:44px;border-radius:11px;background:#120C08;display:grid;place-items:center"><svg width="30" height="30" viewBox="0 0 26 26"><path d="M6 7h14M13 7v13" stroke="#F9F8F5" stroke-width="3.4" fill="none"/></svg></div>tilo</div>`;
const terms = `<html><head><style>${css}body{padding:52px 60px;display:flex;flex-direction:column}
h1{font-family:'Newsreader',serif;font-weight:350;font-size:68px;line-height:1;margin:18px 0 26px}h1 em{font-style:italic;font-weight:300;color:#FF740A}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;flex:1}.c{background:#EDECE1;border-radius:18px;padding:24px 26px}
.t{font-family:'Newsreader',serif;font-size:38px;line-height:1.05;margin-bottom:12px}.t span{color:#666;font-size:22px;font-family:'DM Sans';margin:0 6px}.d{font-size:25px;line-height:1.36}
.f{display:flex;justify-content:space-between;font-size:17px;color:#666;margin-top:18px}</style></head><body>
<div style="display:flex;justify-content:space-between;align-items:center">${logo}<div style="font-size:20px;letter-spacing:.12em;color:#FF740A;font-weight:500">SAVE THIS</div></div>
<h1>Money terms owners <em>confuse</em></h1><div class="g">${pairs.map(([a,b,d])=>`<div class="c"><div class="t">${a}<span>vs</span>${b}</div><div class="d">${d}</div></div>`).join('')}</div>
<div class="f"><span>Examples are illustrations. Sources: Federal Reserve, SBA.gov (checked Jan 1, 2027)</span><span>heytilo.ai</span></div></body></html>`;
const two = (a, b) => `<html><head><style>${css}body{display:flex;gap:28px;justify-content:center;align-items:center;background:#EDECE1}img{width:735px;height:auto;box-shadow:0 6px 24px rgba(18,12,8,.12)}</style></head><body><img src="${uri(a)}"><img src="${uri(b)}"></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  const shoot = async (html, out) => { await p.setContent(html); await p.waitForTimeout(500); await p.screenshot({ path: path.join(root, 'img/social', out) }); console.log(out); };
  await shoot(terms, 'x-money-terms.png');
  for (let i = 1; i <= 8; i += 2) await shoot(two(path.join(root, `img/guides/capital-guide-${i}.png`), path.join(root, `img/guides/capital-guide-${i + 1}.png`)), `x-capital-guide-${(i + 1) / 2}.png`);
  await b.close();
})();
