// One-picture X posts (everything on one image, BookNote style). Rendered at 1110x727 CSS px
// (the Chrome viewport with the side panel open) at 2x, then posted from Chrome by screenshot.
//   node tools/social/make-onepic.js
const path = require('path'); const { chromium } = require('playwright');
const fonts = path.join(__dirname, '../news-cover/fonts');
const ff = (fam, w, file, style = 'normal') => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${style};src:url(file://${fonts}/${file})}`;
const W = 1110, H = 727;
const base = `${ff('Newsreader',350,'newsreader-latin-400-normal.woff2')}${ff('Newsreader',300,'newsreader-latin-300-italic.woff2','italic')}${ff('DM Sans',400,'dm-sans-latin-400-normal.woff2')}${ff('DM Sans',500,'dm-sans-latin-500-normal.woff2')}
*{box-sizing:border-box;margin:0}body{width:${W}px;height:${H}px;background:#F9F8F5;color:#120C08;font-family:'DM Sans',sans-serif;padding:30px 40px 22px;display:flex;flex-direction:column;overflow:hidden}
.top{display:flex;justify-content:space-between;align-items:center}.brand{display:flex;align-items:center;gap:8px;font-weight:500;font-size:20px}
.m{width:28px;height:28px;border-radius:7px;background:#120C08;display:grid;place-items:center}.k{font-size:13px;letter-spacing:.14em;color:#FF740A;font-weight:500}
h1{font-family:'Newsreader',serif;font-weight:350;font-size:44px;line-height:1.02;letter-spacing:-.01em;margin:12px 0 4px}h1 em{font-style:italic;font-weight:300;color:#FF740A}
.sub{font-size:15px;color:#666;margin-bottom:14px}
.f{display:flex;justify-content:space-between;font-size:11.5px;color:#666;margin-top:auto;padding-top:10px;border-top:1px solid #D8D1C0}`;
const logo = `<div class="brand"><div class="m"><svg width="20" height="20" viewBox="0 0 26 26"><path d="M6 7h14M13 7v13" stroke="#F9F8F5" stroke-width="3.4" fill="none"/></svg></div>tilo</div>`;

const rows = [
  ['Grants', 'Never repaid; rare', 'Hiring, training, tech research', 'SBA gives none to start or grow. Fees up front = scam'],
  ['SBA 7(a)', 'Up to $5 million', 'Working capital, buying a business', 'More paperwork; personal guarantee'],
  ['SBA 504', 'Up to $5 million+', 'Buildings, long-life equipment', 'Not for working capital or inventory'],
  ['SBA microloan', 'Up to $50,000', 'Supplies, inventory, newer firms', 'Rates generally 8% to 13%'],
  ['Bank line of credit', 'A set limit', 'Slow months, payroll timing', 'Needs time in business; rate can change'],
  ['Community lender (CDFI)', 'Varies by lender', 'Owners a bank turned down', 'Terms vary; ask for the APR'],
  ['Equipment financing', 'Cost of the equipment', 'Vehicles, machines, kitchens', 'Leased gear isn’t yours until the end'],
  ['Invoice financing', 'Part of unpaid invoices', 'Customers who pay in 30 to 90 days', 'Fees add up if customers pay slowly'],
  ['0% intro business card', 'Your credit limit', 'Short gaps you can repay fast', 'Rate jumps when the intro ends'],
];
const capital = `<html><head><style>${base}
table{width:100%;border-collapse:separate;border-spacing:0;font-size:16px}
th{text-align:left;font-weight:500;font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:#F9F8F5;background:#120C08;padding:8px 12px}
th:first-child{border-radius:8px 0 0 0}th:last-child{border-radius:0 8px 0 0}
td{padding:8px 12px;border-bottom:1px solid #E3DDCF;vertical-align:top;line-height:1.25}td:first-child{font-weight:500}
tr:nth-child(even) td{background:#EDECE1}
.avoid td{background:#120C08 !important;color:#F9F8F5;border:0}.avoid td:first-child{color:#FF740A}
.avoid td:first-child{border-radius:0 0 0 8px}.avoid td:last-child{border-radius:0 0 8px 0}</style></head><body>
<div class="top">${logo}<div class="k">SAVE THIS · 2027</div></div>
<h1>Every way to fund a small business, <em>on one page</em></h1>
<div class="sub">What each one is for, how much, and the catch. Match the money to the need.</div>
<table><tr><th>Option</th><th>How much</th><th>Good for</th><th>The catch</th></tr>
${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}
<tr class="avoid"><td>Merchant cash advance</td><td>Factor 1.1 to 1.5</td><td>Avoid if you can</td><td>A 1.15 factor worked out to about 70% APR (Federal Reserve)</td></tr></table>
<div class="f"><span>Sources: SBA.gov, Treasury CDFI Fund, Federal Reserve. Checked Dec 31, 2026. Not lending advice; Tilo is not a lender.</span><span>Full guide free at heytilo.ai</span></div></body></html>`;

const pairs = [
  ['Factor rate', 'APR', 'A 1.35 factor on $50,000 means you repay $67,500. Paid daily over 9 months, that’s about 84% APR.'],
  ['Markup', 'Margin', 'Buy for $60, sell for $100. Markup: $40 ÷ $60 = 67%. Margin: $40 ÷ $100 = 40%.'],
  ['Profit', 'Cash', 'Profit is sales minus costs on paper. Cash is what’s in the bank. You can be profitable and still run short.'],
  ['Line of credit', 'Term loan', 'A line: borrow what you need, pay interest on what you use. A term loan: one lump sum, fixed payments.'],
  ['Gross profit', 'Net profit', 'Gross: sales minus the cost of what you sold. Net: what’s left after rent, payroll and everything else.'],
  ['Grant', 'Forgivable loan', 'A grant is never repaid. A forgivable loan is repaid unless you meet its terms. The SBA gives no grants to start or grow.'],
];
const terms = `<html><head><style>${base}
.g{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:12px;flex:1;margin:6px 0 12px}
.c{background:#EDECE1;border-radius:14px;padding:16px 18px;display:flex;flex-direction:column}
.t{font-family:'Newsreader',serif;font-size:31px;line-height:1.05;margin-bottom:10px}.t span{color:#FF740A;font-family:'DM Sans';font-size:14px;font-weight:500;margin:0 6px;letter-spacing:.06em}
.d{font-size:21px;line-height:1.36;color:#2a221c}</style></head><body>
<div class="top">${logo}<div class="k">SAVE THIS</div></div>
<h1>6 money terms owners <em>mix up</em>, explained in one line each</h1>
<div class="g">${pairs.map(([a, b, d]) => `<div class="c"><div class="t">${a}<span>VS</span>${b}</div><div class="d">${d}</div></div>`).join('')}</div>
<div class="f"><span>Examples are illustrations. Sources: Federal Reserve, SBA.gov (checked Jan 1, 2027)</span><span>Free weekday money email at heytilo.ai</span></div></body></html>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  for (const [html, out] of [[capital, 'onepic-capital.png'], [terms, 'onepic-money-terms.png']]) {
    await p.setContent(html); await p.waitForTimeout(400);
    console.log(out, await p.evaluate(() => [document.body.scrollHeight, document.body.scrollWidth]));
    await p.screenshot({ path: path.join(__dirname, '../../img/social', out) });
  }
  await b.close();
})();
