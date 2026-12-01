// Run: npm install --no-save playwright && npx playwright install chromium
// node assets/brand/export-brand.mjs
import { chromium } from 'playwright';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const dir=path.dirname(fileURLToPath(import.meta.url));
const out=path.join(dir,'exports');
await mkdir(out,{recursive:true});
const html=await readFile(path.join(dir,'brand-master.html'),'utf8');
const browser=await chromium.launch({headless:true});
try {
for(const scale of [1,2,4]){
 const page=await browser.newPage({deviceScaleFactor:scale,viewport:{width:1200,height:900}});
 await page.setContent(html,{waitUntil:'networkidle'});
 await page.evaluate(async()=>{await document.fonts.load('900 20px Poppins');await document.fonts.ready;if(![...document.fonts].some(f=>f.family.replace(/["']/g,'')==='Poppins'&&f.status==='loaded'))throw Error('Poppins unavailable; refusing fallback export');});
 await page.addStyleTag({content:'body,.sample{background:transparent!important}.sample.dark{background:#0D1B2A!important}.sample{overflow:visible}'});
 const names=['horizontal','dark','monochrome','watermark','icon','wordmark'];
 for(let i=0;i<names.length;i++) await page.locator('.sample').nth(i).screenshot({path:path.join(out,names[i]+'@'+scale+'x.png'),omitBackground:true});
 await page.close();
}
for(const size of [16,32,48,192,512,1080]){
 const page=await browser.newPage({viewport:{width:size,height:size},deviceScaleFactor:1});
 await page.setContent(html);
 await page.evaluate(()=>{const logo=document.querySelector('.logo').cloneNode(true);document.body.replaceChildren(logo);document.body.style.cssText='padding:0;margin:0;background:transparent;overflow:hidden';logo.style.cssText='transform-origin:top left;box-shadow:none;transform:scale('+innerWidth/48+')';});
 await page.screenshot({path:path.join(out,'icon-'+size+'.png'),omitBackground:true});
 await page.close();
}
}finally{await browser.close();}
