const fs=require('fs'),path=require('path'),{chromium}=require('playwright'),sharp=require('sharp');
process.chdir(__dirname);const ROOT=path.join(__dirname,'..'),OUT=path.join(ROOT,'assets/page');fs.mkdirSync(OUT,{recursive:true});
const r=f=>fs.readFileSync(f);const b64=f=>r(f).toString('base64');
const F=b64('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2');
const mark=[...r('logo.svg').toString().matchAll(/<path d="([^"]+)"/g)].slice(0,2).map(m=>`<path d="${m[1]}"/>`).join('');
const M=`<svg class=mark viewBox="0 0 415 247"><defs><linearGradient id=g x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color=#fff stop-opacity=.2 /><stop offset=1 stop-color=#fff stop-opacity=.04 /></linearGradient></defs><g fill="url(#g)">${mark}</g></svg>`;
const C={blue:['#5b9be6','#1f6dc9','#0c3566','#7fb3ff'],violet:['#a594ff','#6d50ee','#2a1f66','#a594ff'],green:['#4cc79c','#0f8f66','#0a4535','#62d6ab'],amber:['#e9ab4a','#b87508','#4f340a','#ffc46b'],none:['#2a2a33','#1a1a21','#121218','#c8c8d2']};
const sh=n=>`<div class=shot><img src="data:image/webp;base64,${b64('screenshots/'+n+'.webp')}"></div>`;
const ic=n=>`<svg viewBox="0 0 24 24">${r('node_modules/simple-icons/icons/'+n+'.svg').toString().match(/<path.*?\/>/)[0]}</svg>`;
const st=[['typescript','TypeScript'],['react','React'],['nextdotjs','Next.js'],['tailwindcss','Tailwind CSS'],['nodedotjs','Node.js'],['postgresql','Postgres'],['stripe','Stripe'],['claude','Claude'],['modelcontextprotocol','MCP'],['replicate','Replicate'],['swift','Swift'],['python','Python'],['tauri','Tauri'],['godotengine','Godot']];
const H=(a,b)=>`<h1>${a}<br><span>${b}</span></h1>`;
// name:[w,h, mw,mh, colour, class, html]
const T={
hero:[1280,600,780,640,'blue','hero',M+`<p class=lead>Robin Trepte, Hamburg</p>`+H('I build AI products.','Then I run them.')+`<p class=sub>Founder and tech &amp; design lead of Twentyfirst.</p>`],
...Object.fromEntries(['Website','LinkedIn','Malt','Email'].map(n=>['link-'+n.toLowerCase(),[320,104,195,92,'none','link',`<b>${n}</b><i>↗</i>`]])),
about:[1280,470,780,690,'none','about',`<h2>I like taking things the whole way: idea, design, code, launch. <em>And then keeping them running.</em></h2><p class=sub>For clients, that means AI that does real work with their data under control. For us, it means our own products. Away from the keyboard I'm on the golf course, where I'm also a licensed coach.</p>`],
ai:[1280,470,780,640,'violet','brand wide',M+`<p class=lead>twentyfirst.ai</p>`+H('Enterprise AI.','Fully controlled.')+`<p class=sub>Leading AI models through one API, in EU regions. Personal data is masked before a text model sees it.</p>`],
dev:[640,440,390,400,'green','brand half',M+`<p class=lead>twentyfirst.dev</p>`+H('Built to ship.','Ready for AI.')+`<p class=sub>Websites, apps, CRM and automation.</p>`],
academy:[640,440,390,400,'amber','brand half',M+`<p class=lead>twentyfirst.academy</p>`+H('Learn AI.','Lead with it.')+`<p class=sub>Practical AI training for teams.</p>`],
...Object.fromEntries([['chatteo','Chatteo','One chat, many AI models','blue'],['trading','21trading','AI trading, within your limits','amber'],['iai','iai.studio','A studio for virtual creators','violet'],['ui','Twentyfirst UI','Two React kits, one API','none'],['hollowmere','Hollowmere','A cozy farming game with co-op','amber'],['city','Tretu City','Build a city together','none']].map(([k,t,d,c])=>['p-'+k,[640,500,390,400,c,'prod',`<h3>${t}</h3><p class=sub>${d}</p>${sh(k)}`]])),
stack:[1280,200,780,420,'none','stack',`<div>${st.map(([i,n])=>`<s>${ic(i)}${n}</s>`).join('')}</div>`],
contact:[1280,400,780,480,'blue','contact',M+H('Got something','in mind?')+`<p class=sub>robin@twentyfirst.media</p>`]};
const css=`@font-face{font-family:G;font-weight:100 900;src:url(data:font/woff2;base64,${F})}*{margin:0;box-sizing:border-box}html{background:transparent}body{padding:8px;height:100vh;font-family:G;color:#f4f4f6;-webkit-font-smoothing:antialiased}
.t{position:relative;height:100%;border-radius:28px;overflow:hidden;padding:0 64px;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(0deg,rgba(8,8,12,.75),transparent 45%),radial-gradient(85% 135% at 100% 15%,var(--a) 0%,var(--b) 32%,var(--c) 58%,transparent 82%),#08080c}
.t:after{content:'';position:absolute;inset:0;border-radius:28px;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.12)}.t>*{position:relative}
.mark{position:absolute!important;right:-30px;top:14%;height:112%}
h1{font-weight:600;letter-spacing:-.045em;line-height:1.03;font-size:84px}h1 span{background:linear-gradient(90deg,#f4f4f6,var(--d) 85%);-webkit-background-clip:text;color:transparent;padding:0 .06em .12em 0;display:inline-block}
.lead{font-size:28px;font-weight:500;color:#c3c3cd;margin-bottom:16px}.sub{font-size:27px;line-height:1.42;color:#b4b4bf;margin-top:16px;max-width:680px}
.hero h1{font-size:118px}.hero .lead{font-size:32px}.hero .sub{font-size:31px}
.link{flex-direction:row;align-items:center;justify-content:space-between;padding:0 32px;background:#15151c}.link b{font-size:30px;font-weight:560}.link i{font-style:normal;font-size:28px;color:#7fb3ff}
.about,.stack{background:#0f0f15}h2{font-size:58px;line-height:1.14;letter-spacing:-.035em;font-weight:560;max-width:1080px}h2 em{font-style:normal;color:#7fb3ff}.about .sub{max-width:1020px;margin-top:28px}
.half{padding:0 44px}.half h1{font-size:64px}.half .mark{height:100%;right:-90px;top:26%}
.prod{padding:36px 40px 0;justify-content:flex-start}.prod h3{font-size:42px;font-weight:600;letter-spacing:-.03em}.prod .sub{margin-top:4px;font-size:26px;color:#d0d0d9}
.shot{margin:28px -40px 0 0;flex:1;border-radius:18px 0 0 0;overflow:hidden;box-shadow:0 0 0 1.5px rgba(255,255,255,.18),0 20px 60px rgba(0,0,0,.5)}.shot img{width:760px;display:block}
.stack div{display:flex;flex-wrap:wrap;gap:28px 24px}.stack s{text-decoration:none;display:flex;align-items:center;gap:9px;font-size:24px;font-weight:500;color:#dcdce3}.stack svg{height:26px;fill:#dcdce3}
.contact .sub{font-size:34px;color:#f4f4f6}
.m{padding:0 48px}.m.hero h1{font-size:74px}.m.hero .sub,.m.about .sub,.m.wide .sub{font-size:34px}.m .mark{height:80%;top:32%}.m.wide h1{font-size:80px}.m.wide .lead,.m.hero .lead{font-size:36px}.m h2{font-size:58px}
.m.link{padding:0;justify-content:center;border-radius:20px}.m.link:after{border-radius:20px}.m.link b{font-size:32px}.m.link i{display:none}
.m.half{padding:0 32px}.m.half h1{font-size:50px}.m.half .lead{font-size:32px}.m.half .sub{display:none}.m.half .mark{height:70%;right:-60px;top:45%}
.m.prod{padding:30px 30px 0}.m.prod h3{font-size:44px}.m.prod .sub{display:none}.m.prod .shot{margin-right:-30px;margin-top:22px}.m.prod .shot img{width:540px}
.m.stack s{font-size:32px}.m.stack div{gap:26px 36px}.m.contact .sub{font-size:42px}`;
(async()=>{const br=await chromium.launch();const jobs=Object.entries(T).flatMap(([n,t])=>[[n,t,0],[n,t,1]]);
await Promise.all([0,1,2,3].map(async()=>{const c=await br.newContext({deviceScaleFactor:1.5});const p=await c.newPage();for(let j;j=jobs.shift();){const[n,[w,h,mw,mh,col,cl,html],m]=j;const v=C[col];await p.setViewportSize({width:m?mw:w,height:m?mh:h});
await p.setContent(`<style>${css}</style><div class="t ${cl} ${m?'m':''}" style="--a:${v[0]};--b:${v[1]};--c:${v[2]};--d:${v[3]}">${html}</div>`);await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))});
const o=await p.evaluate(()=>{const t=document.querySelector('.t').getBoundingClientRect();return [...document.querySelectorAll('h1,h2,h3,p,b,s')].filter(e=>{const x=document.createRange();x.selectNodeContents(e);const q=x.getBoundingClientRect();return q.width&&(q.right>t.right-8||q.bottom>t.bottom-8||q.top<t.top+8)}).map(e=>e.textContent)});if(o.length)console.log('OVERFLOW',n,m,o);
await sharp(await p.screenshot({omitBackground:true})).webp({quality:88}).toFile(path.join(OUT,`${n}${m?'-m':''}.webp`))}}));await br.close()})()
const V='https://twentyfirst.media/en'
const rows=[[['hero','https://robintrepte.de','Robin Trepte, Hamburg. I build AI products. Then I run them. Founder and tech &amp; design lead of Twentyfirst.']],
[['link-website','https://robintrepte.de','Website'],['link-linkedin','https://www.linkedin.com/in/robintrepte/','LinkedIn'],['link-malt','https://www.malt.de/profile/robintrepte','Malt'],['link-email','mailto:robin@twentyfirst.media','Email']],
[['about','https://robintrepte.de','I like taking things the whole way: idea, design, code, launch. And then keeping them running. For clients, that means AI that does real work with their data under control. For us, it means our own products. Away from the keyboard I am on the golf course, where I am also a licensed coach.']],
[['ai','https://twentyfirst.ai','twentyfirst.ai: Enterprise AI. Fully controlled. Leading AI models through one API, in EU regions. Personal data is masked before a text model sees it.']],
[['dev','https://dev.twentyfirst.ai','twentyfirst.dev: Built to ship. Ready for AI. Websites, apps, CRM and automation.'],['academy','https://twentyfirst.academy','twentyfirst.academy: Learn AI. Lead with it. Practical AI training for teams.']],
[['p-chatteo','https://chatteo.de','Chatteo: one chat, many AI models'],['p-trading','https://trading.twentyfirst.media','21trading: AI trading, within your limits']],
[['p-iai','https://iai.twentyfirst.media','iai.studio: a studio for virtual creators'],['p-ui','https://github.com/twentyfirstmedia/ui','Twentyfirst UI: two React kits, one API']],
[['p-hollowmere','https://github.com/robintrepte/hollowmere.tretu.de','Hollowmere: a cozy farming game with co-op'],['p-city','https://city.tretu.de','Tretu City: build a city together']],
[['stack',V+'/ventures','Stack: TypeScript, React, Next.js, Tailwind CSS, Node.js, Postgres, Stripe, Claude, MCP, Replicate, Swift, Python, Tauri, Godot']],
[['contact','mailto:robin@twentyfirst.media','Got something in mind? robin@twentyfirst.media']]];
const tile=([n,u,a],w)=>`<a href="${u}"><picture><source media="(max-width: 600px)" srcset="assets/page/${n}-m.webp"><img src="assets/page/${n}.webp" alt="${a}" width="${w}" align="top"></picture></a>`;
fs.writeFileSync(path.join(ROOT,'README.md'),'<p>'+rows.map(x=>x.map(t=>tile(t,100/x.length+'%')).join('')).join('<br>')+'</p>\n');
