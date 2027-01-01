// "Tilo Money Notes": tall numbered cards (Pascio field-manual style) that summarise an Article,
// one idea per card. node tools/social/make-notes.js -> img/social/notes/capital-NN.png + cover
const path = require('path'); const { chromium } = require('playwright');
const root = path.join(__dirname, '../..');
const fonts = path.join(__dirname, '../news-cover/fonts');
const ff = (fam, w, file, style = 'normal') => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${style};src:url(file://${fonts}/${file})}`;
const W = 540, H = 1080; // CSS px, rendered at 2x -> 1080x2160
const SERIES = 'How to fund your small business in 2027';

const cards = [
  { tag: 'start here', title: 'Match the money to the need',
    stats: [['$50K', 'SBA microloan ceiling'], ['$5M', 'SBA 7(a) ceiling'], ['~70%', 'APR of a 1.15 cash advance']],
    idea: 'The cheapest money is the one built for what you are paying for. Owners get hurt when they use short, costly money for long-term things, or wait until only the fastest option is left.',
    listTitle: 'What to look at first',
    list: [['A building or 10-year equipment', 'SBA 504 or equipment financing.'], ['Payroll, inventory, a slow season', 'A bank line of credit or SBA 7(a).'], ['Under $50,000', 'An SBA microloan or a community lender.'], ['Customers who pay late', 'Invoice financing or a line of credit.'], ['Buying a business', 'SBA 7(a).'], ['Cash fast after a bank said no', 'A community lender (CDFI), not a cash advance.']],
    todo: ['Write down the next big expense you can see coming.', 'Note the date you will need the money.', 'Circle which row above it fits.'],
    close: 'Long-term things get long-term money.' },
  { tag: 'grants', title: 'Grants: never repaid, but rare',
    stats: [['$0', 'SBA grants to start or grow'], ['11', 'agencies run SBIR/STTR'], ['3', 'red flags']],
    idea: 'The SBA says it does not provide grants for starting or expanding a business. Real grants exist, but they pay for a specific thing, in a specific place, by a specific date.',
    listTitle: 'Where real grants come from',
    list: [['Your state and city', 'Economic development agencies fund hiring, training and local growth.'], ['Companies and foundations', 'Contests and grant programs. Competitive, usually small.'], ['SBIR and STTR', 'Equity-free federal awards for tech research. sbir.gov lists what is open.']],
    todo: ['Search your state economic development agency for grants.', 'Walk away if a "grant" asks for a fee first.', 'Ignore grant offers that arrive by social media message.'],
    close: 'Treat grants as a bonus, not a plan.' },
  { tag: 'sba 7(a)', title: 'SBA 7(a): the workhorse loan',
    stats: [['$5M', 'maximum loan'], ['1.25x', 'coverage many banks want'], ['20%+', 'owners usually sign a guarantee']],
    idea: 'You apply at a bank or lender that makes SBA loans, and the SBA guarantees part of the loan. That guarantee is what helps the lender say yes.',
    listTitle: 'What to know before you apply',
    list: [['It covers almost anything', 'Working capital, equipment, buying a business, refinancing debt.'], ['Rates are not a penalty', 'The SBA says rates and fees are generally comparable to non-guaranteed loans.'], ['It takes longer', 'More paperwork and a longer wait than a regular bank loan.'], ['Coverage matters most', 'Lenders check that earnings cover payments. Most 7(a) loans need at least 1.15x.']],
    todo: ['Divide yearly earnings before debt payments by yearly debt payments.', 'If it is under 1.25, fix that before you apply.', 'Ask two SBA lenders for terms, not one.'],
    close: 'Apply before you need it, not the week you do.' },
  { tag: 'sba 504 + micro', title: 'Two SBA loans owners miss',
    stats: [['$5M+', '504 for some projects'], ['$50K', 'microloan maximum'], ['8–13%', 'typical microloan rates']],
    idea: '504 loans are long-term and fixed-rate, for buildings and major equipment. Microloans are small loans through nonprofit lenders, often for businesses a bank turned down.',
    listTitle: 'How they compare',
    list: [['504: good for', 'Buying, building or renovating property; machinery with 10+ years of life.'], ['504: the catch', 'Not for working capital, inventory or rental real estate. 10, 20 or 25-year terms.'], ['Microloan: good for', 'Supplies, inventory, furniture, equipment. Average about $13,000.'], ['Microloan: the catch', 'Cannot pay existing debts or buy real estate. Up to 7 years.']],
    todo: ['Buying property? Ask a Certified Development Company about 504.', 'Need under $50,000? Find an SBA microlender near you.', 'Ask each lender for the APR in writing.'],
    close: 'Small loans and big buildings both have an SBA route.' },
  { tag: 'banks + cdfis', title: 'Banks and community lenders',
    stats: [['1.25x', 'coverage many banks want'], ['CDFI', 'Treasury-certified lenders'], ['APR', 'the number to ask for']],
    idea: 'A line of credit is the right tool for ups and downs. Community lenders (CDFIs) lend to owners banks turn down, often with coaching included.',
    listTitle: 'Three options',
    list: [['Bank line of credit', 'Borrow up to a limit, repay, borrow again. Interest only on what you use.'], ['Community lender (CDFI)', 'Find one with "Find CDFIs in your community" at cdfifund.gov.'], ['Equipment financing', 'The equipment secures the deal. Leased gear is not yours until the end.']],
    todo: ['Ask your bank what a line of credit needs today.', 'Look up the CDFIs in your area.', 'Compare total cost, not the monthly payment.'],
    close: 'Open a line before the slow month, not during it.' },
  { tag: 'the costly one', title: 'Invoices, cards and cash advances',
    stats: [['1.1–1.5', 'typical factor rate'], ['~70%', 'APR the Fed found at 1.15'], ['84%', 'a 1.35 factor over 9 months*']],
    idea: 'Fast money is the most expensive. A merchant cash advance is priced with a factor rate and repaid out of your sales every day or week.',
    listTitle: 'Know the catch',
    list: [['Invoice financing', 'Cash now against unpaid invoices. Fees add up if customers pay slowly.'], ['0% intro business card', 'Fine for short gaps. The rate jumps when the intro ends.'], ['Merchant cash advance', 'A 1.35 factor on $50,000 means repaying $67,500.'], ['Ask for the APR', 'New York and California require many providers to show a cost figure.']],
    todo: ['If you have an advance now, ask for its APR in writing.', 'Price one cheaper option before you sign anything fast.', 'Never use a card as a long-term loan.'],
    close: '*Example, run in a calculator. Not any one lender\'s quote.' },
  { tag: 'do this next', title: 'Five steps before you borrow',
    stats: [['13', 'weeks of cash to map'], ['2', 'options to price'], ['$0', 'cost of SBDC or SCORE help']],
    idea: 'The owners who borrow well are rarely smarter. They just start looking before they need the money.',
    listTitle: 'The five steps',
    list: [['Know your cash', 'A 13-week forecast shows when you will need money and how much.'], ['Match the need', 'Long-term things get long-term money.'], ['Price two options', 'Compare APR and total cost, not the monthly payment.'], ['Get free help', 'An SBDC or SCORE mentor can review your application.'], ['Check your coverage', 'Under 1.25x and many banks will hesitate.']],
    todo: ['Get the free 13-week cash planner at heytilo.ai.', 'Save your nearest SBDC or SCORE contact.', 'Book a free call at heytilo.ai to match the right lender.'],
    close: 'Free weekday email on getting capital and saving money: heytilo.ai' },
];
const N = cards.length;
const css = `${ff('Newsreader',350,'newsreader-latin-400-normal.woff2')}${ff('Newsreader',300,'newsreader-latin-300-italic.woff2','italic')}${ff('DM Sans',400,'dm-sans-latin-400-normal.woff2')}${ff('DM Sans',500,'dm-sans-latin-500-normal.woff2')}
*{box-sizing:border-box;margin:0}body{width:${W}px;height:${H}px;background:#FFFFFF;color:#120C08;font-family:'DM Sans',sans-serif;padding:26px 28px 22px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.top{display:flex;justify-content:space-between;align-items:center;font-size:12px}.num{font-weight:500;letter-spacing:.04em}.pill{border:1px solid #120C08;border-radius:999px;padding:3px 10px;font-size:11px}
.head{display:flex;gap:16px;align-items:center;margin:0}.thumb{width:74px;height:100px;flex:none;background:#120C08;border-radius:4px;padding:8px;color:#F9F8F5;display:flex;flex-direction:column;justify-content:space-between}
.thumb b{font-family:'Newsreader',serif;font-weight:350;font-size:11.5px;line-height:1.1}.thumb i{font-size:7px;font-style:normal;color:#FF740A;letter-spacing:.08em}
h1{font-family:'Newsreader',serif;font-weight:350;font-size:37px;line-height:1.05;letter-spacing:-.01em}.by{font-size:12px;color:#666;margin-top:6px}
.stats{display:grid;grid-template-columns:repeat(3,1fr);border-top:1.5px solid #120C08;border-bottom:1px solid #D8D1C0;padding:12px 0}
.stats div{padding-right:8px}.stats b{display:block;font-family:'Newsreader',serif;font-weight:350;font-size:32px;line-height:1}.stats span{font-size:11.5px;color:#666;line-height:1.25;display:block;margin-top:5px}
.lbl{font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:500;margin-bottom:7px}
.idea{font-size:15.5px;line-height:1.5;padding-bottom:0}
ol{list-style:none;padding:0;display:flex;flex-direction:column;gap:13px}li{display:flex;gap:12px}
.n{flex:none;width:24px;height:20px;border:1.5px solid #120C08;border-radius:4px;font-size:10px;font-weight:500;display:grid;place-items:center}
li:first-child .n{background:#120C08;color:#fff}li strong{display:block;font-size:16px;font-weight:500;margin-bottom:2px}li p{font-size:14px;line-height:1.4;color:#3a322b}
.todo{border-top:1px solid #D8D1C0;padding-top:14px}.todo div{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;line-height:1.35;margin-bottom:9px}.todo i{flex:none;width:13px;height:13px;border:1.5px solid #120C08;border-radius:2px;margin-top:2px}
.close{border-top:1.5px solid #120C08;padding-top:12px;font-family:'Newsreader',serif;font-style:italic;font-weight:300;font-size:18px;line-height:1.3}
.foot{display:flex;justify-content:space-between;font-size:10px;color:#666;margin-top:-6px}`;
const card = (c, i) => `<html><head><style>${css}</style></head><body>
<div class="top"><span class="num">${String(i + 1).padStart(2, '0')}/${String(N).padStart(2, '0')}</span><span class="pill">${c.tag}</span></div>
<div class="head"><div class="thumb"><b>${SERIES}</b><i>TILO · MONEY NOTES</i></div><div><h1>${c.title}</h1><div class="by">Tilo · Money Notes</div></div></div>
<div class="stats">${c.stats.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>
<div><div class="lbl">The idea</div><div class="idea">${c.idea}</div></div>
<div><div class="lbl">${c.listTitle}</div><ol>${c.list.map(([t, d], k) => `<li><span class="n">${String(k + 1).padStart(2, '0')}</span><div><strong>${t}</strong><p>${d}</p></div></li>`).join('')}</ol></div>
<div class="todo"><div class="lbl">Start today</div>${c.todo.map((t) => `<div><i></i><span>${t}</span></div>`).join('')}</div>
<div><div class="close">${c.close}</div>
<div class="foot" style="margin-top:10px"><span>Sources: SBA.gov, sbir.gov, cdfifund.gov, Federal Reserve. Checked Dec 31, 2026. Not lending advice.</span><span>heytilo.ai</span></div></div></body></html>`;
const cover = `<html><head><style>${css}body{width:750px;height:300px;padding:34px 40px;background:#120C08;color:#F9F8F5;justify-content:space-between}
h1{font-size:46px;max-width:560px;color:#F9F8F5}h1 em{font-style:italic;font-weight:300;color:#FF740A}.k{font-size:12px;letter-spacing:.16em;color:#FF740A;font-weight:500}.r{display:flex;justify-content:space-between;font-size:13px;color:#cfc8bb}</style></head><body>
<div class="k">TILO · MONEY NOTES</div><h1>How to fund your small business in 2027 <em>without getting burned</em></h1><div class="r"><span>Every option, what it's for, and the catch</span><span>heytilo.ai</span></div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  for (let i = 0; i < N; i++) {
    await p.setContent(card(cards[i], i)); await p.waitForTimeout(250);
    const over = await p.evaluate(() => { const f = document.querySelector('.foot').getBoundingClientRect(); return { footBottom: Math.round(f.bottom), h: document.body.scrollHeight }; });
    console.log(i + 1, over);
    await p.screenshot({ path: path.join(root, `img/social/notes/capital-${String(i + 1).padStart(2, '0')}.png`) });
  }
  await p.setViewportSize({ width: 750, height: 300 }); await p.setContent(cover); await p.waitForTimeout(250);
  await p.screenshot({ path: path.join(root, 'img/social/notes/capital-cover.png') });
  await b.close();
})();
