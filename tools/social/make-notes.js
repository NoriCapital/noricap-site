// "Tilo Money Notes": tall numbered cards that summarise an X Article, one idea per card, plus
// the Article's 5:2 cover. Built so the TOP of each card (all X shows before someone taps) sells
// the click: a huge number, a bold promise and a simple flow diagram. Below: how it works,
// do / don't, one rule, and a prompt to paste into an AI with the picture.
//   node tools/social/make-notes.js content/notes/<slug>.json
//   -> img/social/notes/<slug>-NN.png (1080x2160) and <slug>-cover.png (1500x600)
// JSON: {slug, series, seriesShort, sources, cover:{title, em, sub}, cards:[{tag, title, promise,
//   flow:[[label, sub] x3], listTitle, list:[[bold, detail] x3-4], dos:[x3], donts:[x3], rule, prompt}]}
// 5 to 7 cards. Keep text to the lengths in content/notes/capital.json or it will overflow.
const path = require('path'); const fs = require('fs'); const { chromium } = require('playwright');
const root = path.join(__dirname, '../..');
const fonts = path.join(__dirname, '../news-cover/fonts');
const ff = (fam, w, file, style = 'normal') => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${style};src:url(file://${fonts}/${file})}`;
const data = JSON.parse(fs.readFileSync(process.argv[2] || path.join(root, 'content/notes/capital.json'), 'utf8'));
const { slug: SLUG, cards } = data; const N = cards.length;
const W = 540, H = 1080;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const hl = (s) => esc(s).replace(/\[([^\]]+)\]/g, '<mark>[$1]</mark>');
const mono = `ui-monospace,'DejaVu Sans Mono',Menlo,monospace`;
const css = `${ff('Newsreader',350,'newsreader-latin-400-normal.woff2')}${ff('Newsreader',300,'newsreader-latin-300-italic.woff2','italic')}${ff('DM Sans',400,'dm-sans-latin-400-normal.woff2')}${ff('DM Sans',500,'dm-sans-latin-500-normal.woff2')}
*{box-sizing:border-box;margin:0}body{width:${W}px;height:${H}px;background:#fff;color:#120C08;font-family:'DM Sans',sans-serif;padding:22px 26px 18px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.top{display:flex;justify-content:space-between;align-items:baseline;font-family:${mono};font-size:13px;letter-spacing:.06em}.top b{font-weight:700}.top span{color:#8a8178}
.sub{display:flex;justify-content:space-between;align-items:center;margin-top:5px}.kick{font-family:${mono};font-size:11px;letter-spacing:.12em;color:#FF740A;font-weight:700;text-transform:uppercase}
.pills{display:flex;gap:5px}.pill{border:1px solid #D8D1C0;border-radius:999px;padding:3px 9px;font-size:11px;color:#4a423b}.pill.o{border-color:#FF740A;color:#FF740A}
.hero{display:flex;gap:12px;align-items:flex-start}.num{font-size:112px;line-height:.8;font-weight:500;color:#FF740A;letter-spacing:-.04em}
.hero h1{font-size:33px;line-height:1.08;font-weight:500;letter-spacing:-.01em}.hero p{font-size:17px;line-height:1.35;color:#3a322b;margin-top:8px}
.lbl{font-family:${mono};font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:#8a8178;margin-bottom:7px}.lbl i{font-style:normal;color:#FF740A}
.flow{background:#F6F4EE;border:1px solid #E3DDCF;border-radius:10px;padding:12px 12px;display:flex;align-items:center;justify-content:space-between}
.node{flex:1;background:#fff;border:1.5px solid #120C08;border-radius:7px;padding:10px 6px;text-align:center}.node b{display:block;font-size:16.5px;font-weight:500}.node span{font-size:11.5px;color:#8a8178}
.node.o{border-color:#FF740A;background:#FFF3E8}.node.o b{color:#C24E00}.arr{width:24px;text-align:center;color:#120C08;font-size:16px}
ol{list-style:none;padding:0;display:flex;flex-direction:column;gap:10px}li{display:flex;gap:10px;font-size:15.5px;line-height:1.35}
.n{flex:none;width:20px;height:20px;background:#120C08;color:#fff;border-radius:3px;font-size:11px;font-weight:500;display:grid;place-items:center;margin-top:1px}li b{font-weight:500}
.two{display:grid;grid-template-columns:1fr 1fr;gap:16px}.two div p{font-size:14.5px;line-height:1.3;margin-bottom:7px;display:flex;gap:6px}.ok{color:#1f7a3f;font-weight:700}.no{color:#B0362C;font-weight:700}
.rule{border-left:4px solid #FF740A;background:#FFF7EF;padding:11px 14px;font-size:17px;line-height:1.35;border-radius:0 6px 6px 0}
.ph{display:flex;justify-content:space-between;align-items:center}.copy{background:#120C08;color:#fff;font-family:${mono};font-size:10.5px;padding:3px 8px;border-radius:4px}
.prompt{background:#F6F4EE;border:1px solid #E3DDCF;border-radius:8px;padding:12px 14px;font-family:${mono};font-size:12.5px;line-height:1.5;color:#2a221c}
mark{background:#FFE2C7;color:#8a3a00;padding:0 2px;border-radius:2px}
.foot{display:flex;justify-content:space-between;gap:10px;font-size:10px;color:#8a8178;border-top:1px solid #E3DDCF;padding-top:8px}`;
const card = (c, i) => `<html><head><style>${css}</style></head><body>
<div><div class="top"><b>TILO · MONEY NOTES</b><span>${esc(data.seriesShort || '').toUpperCase()} · ${String(i + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}</span></div>
<div class="sub"><span class="kick">Save this page. Send it to your AI.</span><span class="pills"><span class="pill o">${esc(c.tag)}</span><span class="pill">sources checked</span></span></div></div>
<div class="hero"><div class="num">${String(i + 1).padStart(2, '0')}</div><div><h1>${esc(c.title)}</h1><p>${esc(c.promise)}</p></div></div>
<div><div class="lbl">— How it flows</div><div class="flow">${c.flow.map(([l, s], k) => `${k ? '<div class="arr">→</div>' : ''}<div class="node${k === c.flow.length - 1 ? ' o' : ''}"><b>${esc(l)}</b><span>${esc(s)}</span></div>`).join('')}</div></div>
<div><div class="lbl">— ${esc(c.listTitle)}</div><ol>${c.list.map(([t, d], k) => `<li><span class="n">${k + 1}</span><span><b>${esc(t)}.</b> ${esc(d)}</span></li>`).join('')}</ol></div>
<div class="two"><div><div class="lbl">— <i>Do</i></div>${c.dos.map((t) => `<p><span class="ok">✓</span><span>${esc(t)}</span></p>`).join('')}</div><div><div class="lbl">— <i>Don't</i></div>${c.donts.map((t) => `<p><span class="no">✕</span><span>${esc(t)}</span></p>`).join('')}</div></div>
<div><div class="lbl">— The rule</div><div class="rule">${esc(c.rule)}</div></div>
<div><div class="ph"><div class="lbl" style="margin:0">— Paste into your AI with this picture</div><span class="copy">copy prompt</span></div><div class="prompt" style="margin-top:7px">${hl(c.prompt)}</div></div>
<div class="foot"><span>${esc(data.sources)}</span><span style="white-space:nowrap">heytilo.ai</span></div></body></html>`;
const cover = `<html><head><style>${css}body{width:750px;height:300px;padding:34px 40px;background:#120C08;color:#F9F8F5;justify-content:space-between}
h1{font-family:'Newsreader',serif;font-weight:350;font-size:46px;line-height:1.02;max-width:600px;color:#F9F8F5}h1 em{font-style:italic;font-weight:300;color:#FF740A}.k{font-family:${mono};font-size:12px;letter-spacing:.16em;color:#FF740A;font-weight:700}.r{display:flex;justify-content:space-between;font-size:13px;color:#cfc8bb}</style></head><body>
<div class="k">TILO · MONEY NOTES</div><h1>${esc(data.cover.title)} <em>${esc(data.cover.em)}</em></h1><div class="r"><span>${esc(data.cover.sub)}</span><span>heytilo.ai</span></div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  for (let i = 0; i < N; i++) {
    await p.setContent(card(cards[i], i)); await p.waitForTimeout(250);
    const r = await p.evaluate(() => { const kids = [...document.body.children]; const used = kids.reduce((s, k) => s + k.getBoundingClientRect().height, 0); return { overflow: document.body.scrollHeight > innerHeight, spare: Math.round(innerHeight - 40 - used) }; });
    console.log(String(i + 1).padStart(2, '0'), JSON.stringify(r));
    await p.screenshot({ path: path.join(root, `img/social/notes/${SLUG}-${String(i + 1).padStart(2, '0')}.png`) });
  }
  await p.setViewportSize({ width: 750, height: 300 }); await p.setContent(cover); await p.waitForTimeout(250);
  await p.screenshot({ path: path.join(root, `img/social/notes/${SLUG}-cover.png`) });
  await b.close();
})();
