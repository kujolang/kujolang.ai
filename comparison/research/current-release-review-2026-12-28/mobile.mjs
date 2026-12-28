import {chromium} from './node_modules/playwright/index.mjs';
import {writeFile} from 'node:fs/promises';
const paths=['','kujo-vs-bend/','kujo-vs-baml/','kujo-vs-zero/','ai-native-programming-languages/','programming-languages-for-ai-agents/','ai-code-verification-tools/','verify-agent-workflows/'];
const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
const rows=[];
for(const path of paths){const response=await page.goto('http://127.0.0.1:4188/compare/'+path,{waitUntil:'domcontentloaded'});await page.waitForTimeout(1000);rows.push({path,status:response.status(),...await page.evaluate(()=>({innerWidth,documentWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,tables:[...document.querySelectorAll('.hub-matrix')].map(e=>({client:e.clientWidth,scroll:e.scrollWidth}))}))});}
await browser.close();await writeFile('/tmp/kujo-comparison-audit-20261228/mobile-results.json',JSON.stringify(rows,null,2)+'\n');console.log(JSON.stringify(rows));
