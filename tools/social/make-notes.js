// "Tilo Money Notes": tall numbered cards (Pascio field-manual style) that summarise an X Article,
// one idea per card, plus the Article's 5:2 cover.
//   node tools/social/make-notes.js content/notes/<slug>.json -> img/social/notes/<slug>-NN.png, <slug>-cover.png
// JSON: {slug, series, sources, cover:{title, em, sub}, cards:[{tag, title, stats:[[big,label]x3], idea, listTitle, list:[[bold,detail]], todo:[...3], close}]}
// 5 to 7 cards. Keep each card's text to the lengths in content/notes/capital.json or it will overflow.
const path = require('path'); const { chromium } = require('playwright');
const root = path.join(__dirname, '../..');
const fonts = path.join(__dirname, '../news-cover/fonts');
const ff = (fam, w, file, style = 'normal') => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${style};src:url(file://${fonts}/${file})}`;
const W = 540, H = 1080; // CSS px, rendered at 2x -> 1080x2160

const fs = require('fs');
const input = process.argv[2] || path.join(root, 'content/notes/capital.json');
const data = JSON.parse(fs.readFileSync(input, 'utf8'));
const SLUG = data.slug; const cards = data.cards;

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
<div class="head"><div class="thumb"><b>${data.series}</b><i>TILO · MONEY NOTES</i></div><div><h1>${c.title}</h1><div class="by">Tilo · Money Notes</div></div></div>
<div class="stats">${c.stats.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>
<div><div class="lbl">The idea</div><div class="idea">${c.idea}</div></div>
<div><div class="lbl">${c.listTitle}</div><ol>${c.list.map(([t, d], k) => `<li><span class="n">${String(k + 1).padStart(2, '0')}</span><div><strong>${t}</strong><p>${d}</p></div></li>`).join('')}</ol></div>
<div class="todo"><div class="lbl">Start today</div>${c.todo.map((t) => `<div><i></i><span>${t}</span></div>`).join('')}</div>
<div><div class="close">${c.close}</div>
<div class="foot" style="margin-top:10px"><span>${data.sources}</span><span>heytilo.ai</span></div></div></body></html>`;
const cover = `<html><head><style>${css}body{width:750px;height:300px;padding:34px 40px;background:#120C08;color:#F9F8F5;justify-content:space-between}
h1{font-size:46px;max-width:560px;color:#F9F8F5}h1 em{font-style:italic;font-weight:300;color:#FF740A}.k{font-size:12px;letter-spacing:.16em;color:#FF740A;font-weight:500}.r{display:flex;justify-content:space-between;font-size:13px;color:#cfc8bb}</style></head><body>
<div class="k">TILO · MONEY NOTES</div><h1>${data.cover.title} <em>${data.cover.em}</em></h1><div class="r"><span>${data.cover.sub}</span><span>heytilo.ai</span></div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  for (let i = 0; i < N; i++) {
    await p.setContent(card(cards[i], i)); await p.waitForTimeout(250);
    const over = await p.evaluate(() => { const f = document.querySelector('.foot').getBoundingClientRect(); return { footBottom: Math.round(f.bottom), h: document.body.scrollHeight }; });
    console.log(i + 1, over);
    await p.screenshot({ path: path.join(root, `img/social/notes/${SLUG}-${String(i + 1).padStart(2, '0')}.png`) });
  }
  await p.setViewportSize({ width: 750, height: 300 }); await p.setContent(cover); await p.waitForTimeout(250);
  await p.screenshot({ path: path.join(root, `img/social/notes/${SLUG}-cover.png`) });
  await b.close();
})();
