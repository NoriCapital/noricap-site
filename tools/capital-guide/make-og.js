const path=require('path');const {chromium}=require('playwright');
const root='/home/claude/noricap-site';const fonts=root+'/tools/news-cover/fonts';
const ff=(f,w,file,s='normal')=>`@font-face{font-family:'${f}';font-weight:${w};font-style:${s};src:url(file://${fonts}/${file})}`;
const html=`<html><head><style>${ff('Newsreader',300,'newsreader-latin-300-normal.woff2')}${ff('Newsreader',300,'newsreader-latin-300-italic.woff2','italic')}${ff('DM Sans',400,'dm-sans-latin-400-normal.woff2')}${ff('DM Sans',500,'dm-sans-latin-500-normal.woff2')}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#EDECE1;font-family:'DM Sans';color:#120C08;display:flex;overflow:hidden}
.l{flex:1;padding:56px 0 50px 64px;display:flex;flex-direction:column;justify-content:space-between}
.brand{display:flex;align-items:center;gap:10px;font-size:30px;font-weight:500}.m{width:40px;height:40px;border-radius:9px;background:#120C08;display:flex;align-items:center;justify-content:center}
h1{font-family:Newsreader;font-weight:300;font-size:64px;line-height:1.02;letter-spacing:-.02em}h1 i{color:#E0650A}
.k{font-size:17px;letter-spacing:.14em;text-transform:uppercase;color:#C85A00;font-weight:500}p{font-size:22px;color:#4A4440}
.r{width:470px;position:relative}.r img{position:absolute;width:300px;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.18)}
</style></head><body><div class="l"><div class="brand"><div class="m"><svg width="26" height="26" viewBox="0 0 26 26"><path d="M6 7h14M13 7v13" stroke="#F9F8F5" stroke-width="3.4" fill="none"/></svg></div>tilo</div>
<div><div class="k">Free 8-page guide</div><h1 style="margin-top:14px">Every way to fund a small business, <i>compared</i>.</h1></div><p>Grants, SBA loans, banks, community lenders, cards, and the one to avoid.</p></div>
<div class="r"><img src="file://${root}/img/guides/capital-guide-4.png" style="left:150px;top:70px;transform:rotate(5deg)"><img src="file://${root}/img/guides/capital-guide-2.png" style="left:95px;top:60px;transform:rotate(-2deg)"><img src="file://${root}/img/guides/capital-guide-1.png" style="left:30px;top:50px;transform:rotate(-6deg)"></div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});await p.setContent(html,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:root+'/img/guides/capital-guide-og.png'});await b.close();})();
