import { chromium } from '/Users/robertdevore/2026/Kujolang/kujo-repos/ai-chat/node_modules/playwright/index.mjs';
import { writeFile } from 'node:fs/promises';
const paths=['','kujo-vs-bend/','kujo-vs-baml/','kujo-vs-zero/','ai-native-programming-languages/','programming-languages-for-ai-agents/','ai-code-verification-tools/','verify-agent-workflows/'];
const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
const results=[];
for(const path of paths){const response=await page.goto('http://127.0.0.1:4188/compare/'+path,{waitUntil:'domcontentloaded'});await page.waitForTimeout(1200);const data=await page.evaluate(()=>({innerWidth:innerWidth,documentWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,h1:document.querySelector('h1')?.innerText,tables:[...document.querySelectorAll('.hub-matrix')].map(e=>({client:e.clientWidth,scroll:e.scrollWidth}))}));results.push({path,status:response.status(),...data});}
await page.screenshot({path:'/tmp/kujo-comparison-audit-20261222/mobile-final.png'});await browser.close();await writeFile('/tmp/kujo-comparison-audit-20261222/mobile-results.json',JSON.stringify(results,null,2)+'\n');console.log(JSON.stringify(results));
