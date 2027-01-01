// Renders "The small business capital guide" (8 pages, 1080x1350) to img/guides/capital-guide-N.png
// and guides/tilo-small-business-capital-guide.pdf. Run from the repo root: node tools/capital-guide/make-guide.js
// Facts checked December 31, 2026 on sba.gov, sbir.gov, cdfifund.gov and the Federal Reserve (see the guide page's sources).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..', '..');
const fonts = path.join(root, 'tools', 'news-cover', 'fonts');
const ff = (fam, w, file, style = 'normal') => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${style};src:url(file://${fonts}/${file})}`;
const N = 8;
const logo = `<div class="brand"><div class="m"><svg width="30" height="30" viewBox="0 0 26 26"><path d="M6 7h14M13 7v13" stroke="#F9F8F5" stroke-width="3.4" fill="none"/></svg></div>tilo</div>`;
const frame = (n, label, body, cls = '') => `<section class="page ${cls}"><div class="top">${logo}<div class="k">${label}</div></div><div class="body">${body}</div><div class="foot"><span>The small business capital guide · heytilo.ai</span><span>${n} / ${N}</span></div></section>`;
const opt = (name, what, good, catchTxt) => `<div class="opt"><h3>${name}</h3><p>${what}</p><div class="gc"><div><b>Good for</b>${good}</div><div><b>The catch</b>${catchTxt}</div></div></div>`;

const pages = [
  frame(1, 'Tilo guide · 2027', `
    <h1 class="cover">Every way to fund a small business, <i>compared</i>.</h1>
    <p class="lede">Grants, SBA loans, banks, community lenders, invoice financing, cards, and the one to avoid. What each is good for, and the catch.</p>
    <ul class="toc"><li><span>2</span>Start here: match the money to the need</li><li><span>3</span>Grants: never repaid, but rare</li><li><span>4</span>SBA 7(a) loans</li><li><span>5</span>SBA 504 and microloans</li><li><span>6</span>Banks and community lenders</li><li><span>7</span>Invoices, cards and the costly one</li><li><span>8</span>Do this next</li></ul>
    <p class="save">Save this. Swipe for all 8 pages.</p>`, 'stone'),
  frame(2, 'Start here', `
    <h2>Match the money to the <i>need</i>.</h2>
    <p class="intro">The cheapest money is the one built for what you're paying for.</p>
    <table><tr><th>You need money to…</th><th>Look at first</th></tr>
    <tr><td>Buy a building, land or long-life equipment</td><td>SBA 504, equipment financing</td></tr>
    <tr><td>Cover payroll, inventory or a slow season</td><td>Bank line of credit, SBA 7(a)</td></tr>
    <tr><td>Borrow a small amount, under $50,000</td><td>SBA microloan, community lender</td></tr>
    <tr><td>Bridge customers who pay late</td><td>Invoice financing, line of credit</td></tr>
    <tr><td>Buy a business or refinance debt</td><td>SBA 7(a)</td></tr>
    <tr><td>Fund tech research and development</td><td>SBIR / STTR awards</td></tr>
    <tr><td>Get cash fast after a bank said no</td><td>Community lender (CDFI), not a cash advance</td></tr></table>`),
  frame(3, 'Grants', `
    <h2>Grants: never repaid, but <i>rare</i> and specific.</h2>
    <p class="big">The SBA says it does not provide grants for starting or expanding a business.</p>
    <h3>Where real grants come from</h3>
    <ul class="pts"><li><b>Your state and city.</b> Economic development agencies fund hiring, training and local growth programs, each with its own deadline.</li><li><b>Companies and foundations.</b> Contests and grant programs for owners, usually competitive.</li><li><b>SBIR / STTR.</b> Equity-free federal awards for small businesses developing technology, through 11 agencies. Check sbir.gov for what's open.</li></ul>
    <div class="warn"><b>Walk away if a "grant" asks you to pay a fee first, finds you through a social media message, or promises approval.</b></div>`, 'peach'),
  frame(4, 'SBA 7(a)', `
    <h2>SBA 7(a): up to <i>$5 million</i> for almost any business use.</h2>
    <p class="intro">SBA's main loan program. You apply at a bank or lender that makes SBA loans; the SBA guarantees part of the loan, which helps the lender say yes.</p>
    <div class="gc big2"><div><b>Good for</b>Working capital, equipment, buying a business, refinancing debt. SBA says rates and fees are generally comparable to non-guaranteed loans.</div><div><b>The catch</b>More paperwork and a longer wait than a regular bank loan. Lenders look at cash flow, credit and collateral, and owners of 20% or more usually sign a personal guarantee.</div></div>
    <p class="tip">Tip: lenders check that your earnings cover the payments. Many banks look for 1.25x. Run yours at heytilo.ai/calculators.</p>`),
  frame(5, 'SBA 504 and microloans', `
    ${opt('SBA 504 loans', 'Long-term, fixed-rate loans for real estate and major equipment, made with a community-based Certified Development Company. Up to $5 million, more for some projects; 10, 20 or 25-year terms.', 'Buying, building or renovating property; machinery with 10+ years of useful life.', 'Not for working capital, inventory or rental real estate.')}
    ${opt('SBA microloans', 'Up to $50,000 through nonprofit intermediary lenders. The average is about $13,000, terms run up to 7 years, and rates are generally 8% to 13%.', 'Working capital, inventory, supplies, furniture and equipment, and businesses banks turn down.', 'Can\'t be used to pay existing debts or buy real estate. Each lender sets its own terms.')}`, 'stone'),
  frame(6, 'Banks and community lenders', `
    ${opt('Bank line of credit', 'Borrow up to a set limit when you need it, pay it back, borrow again. You pay interest only on what you use.', 'Smoothing slow months, payroll timing, seasonal inventory.', 'Usually needs time in business and steady revenue; the rate can change.')}
    ${opt('Community lenders (CDFIs)', 'Mission-driven lenders certified by the U.S. Treasury\'s CDFI Fund to serve underserved communities. Find one with the "Find CDFIs in your community" tool at cdfifund.gov.', 'Owners a bank turned down, newer businesses, smaller loans, coaching with the loan.', 'Loan sizes and rates vary by lender; ask for the APR.')}
    ${opt('Equipment financing', 'A loan or lease where the equipment itself secures the deal.', 'Vehicles, machines, kitchens, tools.', 'You don\'t fully own leased equipment until the end; compare the total cost.')}`),
  frame(7, 'Invoices, cards and the costly one', `
    ${opt('Invoice financing', 'Get cash now against invoices your customers haven\'t paid yet; you pay a fee for each invoice.', 'Businesses with reliable customers on 30 to 90-day terms.', 'Fees add up if customers pay slowly. Compare the yearly cost.')}
    ${opt('Business credit cards', 'Some offer a 0% intro APR for a set period.', 'Short gaps you can repay before the intro period ends.', 'The rate jumps when the intro period ends. Never a long-term loan.')}
    <div class="warn big3"><b>Merchant cash advance: the costly one.</b> Priced with a factor rate (typically 1.1 to 1.5) and repaid daily from your sales. The Federal Reserve found a 1.15 factor rate worked out to about a 70% APR. Ask for the APR in writing; New York and California require many providers to show it.</div>`, 'peach'),
  frame(8, 'Do this next', `
    <h2>Five steps before you <i>borrow</i>.</h2>
    <ol class="steps"><li><b>Know your cash.</b> A 13-week cash forecast shows when you'll need money and how much. Free planner at heytilo.ai.</li><li><b>Match the need</b> with page 2.</li><li><b>Price two options</b> and compare the APR and total cost, not the monthly payment.</li><li><b>Get free help.</b> Your local Small Business Development Center or SCORE mentor can review a loan application at no cost.</li><li><b>Want a hand?</b> We help connect businesses to the right kind of lenders based on their needs, so they avoid merchant cash advances or other predatory loans. Book a free call at heytilo.ai.</li></ol>
    <div class="nl">Get capital. Save money. Every weekday.<span>Free email for small business owners · heytilo.ai</span></div>
    <p class="fine">For information only; not financial, tax, legal or lending advice. Tilo is not a lender. Facts checked December 31, 2026 on sba.gov, sbir.gov, cdfifund.gov and federalreserve.gov.</p>`, 'stone'),
];

const css = `${ff('Newsreader',300,'newsreader-latin-300-normal.woff2')}${ff('Newsreader',300,'newsreader-latin-300-italic.woff2','italic')}${ff('Newsreader',400,'newsreader-latin-400-normal.woff2')}
${ff('DM Sans',400,'dm-sans-latin-400-normal.woff2')}${ff('DM Sans',500,'dm-sans-latin-500-normal.woff2')}
*{margin:0;box-sizing:border-box}body{background:#ccc}
.page{width:1080px;height:1350px;background:#F9F8F5;color:#120C08;font-family:'DM Sans';padding:76px 80px 60px;display:flex;flex-direction:column;page-break-after:always;overflow:hidden}
.page.stone{background:#EDECE1}.page.peach{background:#FFF3E8}
.top{display:flex;justify-content:space-between;align-items:center}
.brand{display:flex;align-items:center;gap:12px;font-weight:500;font-size:36px;letter-spacing:-.03em}
.m{width:46px;height:46px;border-radius:11px;background:#120C08;display:flex;align-items:center;justify-content:center}
.k{font-size:19px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:#C85A00}
.body{flex:1;display:flex;flex-direction:column;justify-content:center;gap:26px;padding:30px 0}
.foot{display:flex;justify-content:space-between;font-size:18px;color:#666;border-top:1px solid #D8D1C0;padding-top:18px;letter-spacing:.02em}
h1,h2{font-family:Newsreader;font-weight:300;letter-spacing:-.025em;line-height:1.02}
h1 i,h2 i{font-style:italic;color:#E0650A}
h1.cover{font-size:104px}
h2{font-size:74px}
h3{font-size:31px;font-weight:500;letter-spacing:-.01em}
p,li,td,th{font-size:27px;line-height:1.38}
.lede{font-size:31px;color:#4A4440;max-width:880px}
.intro{font-size:29px;color:#4A4440}
.toc{list-style:none;padding:0;border-top:1px solid #D8D1C0}
.toc li{display:flex;gap:22px;padding:11px 0;border-bottom:1px solid #D8D1C0;font-size:27px}
.toc span{color:#C85A00;font-weight:500;width:28px}
.save{font-size:26px;font-weight:500;color:#C85A00}
table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #D8D1C0;border-radius:14px}
th{text-align:left;background:#120C08;color:#F9F8F5;font-weight:500;padding:16px 20px;font-size:24px}
td{padding:15px 20px;border-top:1px solid #E3DDCF;vertical-align:top;font-size:25px}
td:last-child{font-weight:500}
.big{font-family:Newsreader;font-size:46px;line-height:1.15;font-weight:400}
.pts{padding-left:30px;display:flex;flex-direction:column;gap:14px}
.warn{background:#120C08;color:#F9F8F5;border-radius:16px;padding:24px 28px;font-size:26px;line-height:1.4}
.warn b{color:#FF9A4D}
.big3{font-size:25px}
.gc{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.gc>div{background:#fff;border:1px solid #D8D1C0;border-radius:14px;padding:16px 18px;font-size:23px;line-height:1.38}
.gc b{display:block;font-size:17px;letter-spacing:.12em;text-transform:uppercase;color:#C85A00;font-weight:500;margin-bottom:6px}
.big2>div{font-size:27px;padding:22px 24px}
.opt{display:flex;flex-direction:column;gap:10px}
.opt p{font-size:25px}
.tip{font-size:25px;color:#4A4440;border-left:4px solid #FF740A;padding-left:18px}
.steps{padding-left:36px;display:flex;flex-direction:column;gap:16px}
.steps li{font-size:27px}
.nl{background:#120C08;color:#F9F8F5;border-radius:16px;padding:24px 28px;font-family:Newsreader;font-size:40px;line-height:1.15}
.nl span{display:block;font-family:'DM Sans';font-size:22px;color:#CFC8BD;margin-top:8px}
.fine{font-size:17px;color:#666;line-height:1.4}
`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${pages.join('')}</body></html>`;

(async () => {
  const outImg = path.join(root, 'img', 'guides');
  fs.mkdirSync(outImg, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.page')].map((s, i) => { const b = s.querySelector('.body'); return b.scrollHeight > b.clientHeight + 2 ? i + 1 : 0; }).filter(Boolean));
  if (over.length) console.log('WARNING overflow on pages', over.join(','));
  const els = await p.$$('.page');
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(outImg, `capital-guide-${i + 1}.png`) });
  await p.pdf({ path: path.join(root, 'guides', 'tilo-small-business-capital-guide.pdf'), width: '1080px', height: '1350px', printBackground: true, pageRanges: '1-8' });
  await b.close();
  console.log('done');
})();
