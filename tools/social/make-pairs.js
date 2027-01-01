// One-picture post: "Money terms owners confuse". node tools/social/make-pairs.js -> img/social/money-terms-owners-confuse.png
const path = require('path'); const { chromium } = require('playwright');
const fonts = path.join(__dirname, '../news-cover/fonts');
const ff = (fam, w, file, style = 'normal') => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${style};src:url(file://${fonts}/${file})}`;
const pairs = [
  ['Factor rate', 'APR', 'A 1.35 factor on $50,000 means you repay $67,500. Paid daily over 9 months, that works out to about 84% APR.'],
  ['Markup', 'Margin', 'Buy for $60, sell for $100. Markup is $40 ÷ $60 = 67%. Margin is $40 ÷ $100 = 40%.'],
  ['Profit', 'Cash', 'Profit is sales minus costs on paper. Cash is what is in the bank. A profitable month can still run short if customers pay late.'],
  ['Line of credit', 'Term loan', 'A line: draw what you need, pay interest on what you use. For ups and downs. A term loan: one lump sum, fixed payments. For one big purchase.'],
  ['Gross profit', 'Net profit', 'Gross: sales minus the cost of what you sold. Net: what is left after rent, payroll and every other cost too.'],
  ['Grant', 'Forgivable loan', 'A grant is never repaid. A forgivable loan must be repaid unless you meet its conditions. The SBA does not give grants to start or grow a business.'],
];
const html = `<html><head><style>${ff('Newsreader',350,'newsreader-latin-400-normal.woff2')}${ff('Newsreader',300,'newsreader-latin-300-italic.woff2','italic')}${ff('DM Sans',400,'dm-sans-latin-400-normal.woff2')}${ff('DM Sans',500,'dm-sans-latin-500-normal.woff2')}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;background:#F9F8F5;color:#120C08;font-family:'DM Sans',sans-serif;padding:64px 70px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center}.brand{display:flex;align-items:center;gap:12px;font-weight:500;font-size:30px}.m{width:44px;height:44px;border-radius:11px;background:#120C08;display:grid;place-items:center}
.k{font-size:20px;letter-spacing:.12em;text-transform:uppercase;color:#FF740A;font-weight:500}
h1{font-family:'Newsreader',serif;font-weight:350;font-size:76px;line-height:1.02;margin:34px 0 30px;letter-spacing:-.01em}h1 em{font-style:italic;font-weight:300;color:#FF740A}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:1}.c{background:#EDECE1;border-radius:18px;padding:24px 26px}
.t{font-family:'Newsreader',serif;font-size:40px;line-height:1.05;margin-bottom:12px}.t span{color:#666;font-size:24px;font-family:'DM Sans';margin:0 6px}
.d{font-size:27px;line-height:1.36;color:#2a221c}
.foot{display:flex;justify-content:space-between;font-size:17px;color:#666;margin-top:22px;border-top:1px solid #D8D1C0;padding-top:16px}</style></head><body>
<div class="top"><div class="brand"><div class="m"><svg width="30" height="30" viewBox="0 0 26 26"><path d="M6 7h14M13 7v13" stroke="#F9F8F5" stroke-width="3.4" fill="none"/></svg></div>tilo</div><div class="k">Save this</div></div>
<h1>Money terms owners <em>confuse</em></h1>
<div class="grid">${pairs.map(([a,b,d])=>`<div class="c"><div class="t">${a}<span>vs</span>${b}</div><div class="d">${d}</div></div>`).join('')}</div>
<div class="foot"><span>Examples are illustrations. Sources: Federal Reserve, SBA.gov (checked Jan 1, 2027)</span><span>heytilo.ai</span></div></body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } }); await p.setContent(html); await p.waitForTimeout(400);
  const over = await p.evaluate(() => document.body.scrollHeight); console.log('height', over);
  await p.screenshot({ path: path.join(__dirname, '../../img/social/money-terms-owners-confuse.png') }); await b.close(); })();
