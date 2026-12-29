// Run with Node 22+ on macOS with Impact and Helvetica Neue installed.
import { readFile } from "node:fs/promises";
import { chromium } from "playwright-core";
process.chdir(import.meta.dirname);
const assets={
  "blood.svg":"https://raw.githubusercontent.com/anomalyco/bloodshot/dev/docs/brand/bloodshot-dark.svg",
  "logo-dark.svg":"https://hyperframes.studio/home/logo-dark.svg",
  "DepartureMono-Regular.woff2":"../DepartureMono-Regular.woff2",
  "K.svg":"../K.svg"
};
let html=await readFile("graphic.html","utf8");
for(const [key,path] of Object.entries(assets)){
  let bytes;
  if(path.startsWith("https:")){
    const response=await fetch(path);
    if(!response.ok)throw Error(path+" "+response.status);
    bytes=Buffer.from(await response.arrayBuffer());
  }else bytes=await readFile(path);
  const format=key.endsWith("svg")?"image/svg+xml":"font/woff2";
  html=html.replace(key,"data:"+format+";base64,"+bytes.toString("base64"));
}
const browser=await chromium.launch({executablePath:"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"});
try{
 const p=await browser.newPage({viewport:{width:1080,height:1080},deviceScaleFactor:2});
 await p.setContent(html);
 await p.evaluate(async()=>{
   await document.fonts.ready;
   await Promise.all([...document.images].map(i=>i.decode()));
   if(document.body.scrollHeight>1080 || document.body.scrollWidth>1080)throw Error("Overflow");
 });
 await p.screenshot({path:"Bloodshot-Canvas-vs-HyperFrames.png"});
}finally{await browser.close()}
