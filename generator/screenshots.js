// Takes new product screenshots. Check them before you build: cookie banners or loading states can end up in the picture.
const path=require('path'),{chromium}=require('playwright'),sharp=require('sharp');
const SITES={chatteo:'https://chatteo.de',trading:'https://trading.twentyfirst.media',iai:'https://iai.twentyfirst.media',ui:'https://ui.twentyfirst.media',hollowmere:'https://hollowmere.tretu.de',city:'https://city.tretu.de'};
(async()=>{const b=await chromium.launch();await Promise.all(Object.entries(SITES).map(async([n,u])=>{const p=await b.newPage({viewport:{width:1280,height:800},colorScheme:'dark',locale:'en-US'});
try{await p.goto(u,{timeout:25000});await p.waitForTimeout(5000);
for(const l of [p.getByText('Switch to English'),p.getByRole('button',{name:/^(only necessary|necessary only|reject|decline|ablehnen|nur notwendige)/i})]){const x=l.first();if(await x.isVisible()){await x.click();await p.waitForTimeout(3000)}}
await sharp(await p.screenshot()).webp({quality:95}).toFile(path.join(__dirname,'screenshots',n+'.webp'));console.log('ok',n)}catch(e){console.error('failed',n,e.message.split('\n')[0]);process.exitCode=1}}));await b.close()})();
