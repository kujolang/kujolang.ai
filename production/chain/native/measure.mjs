// Run inside a dedicated Linux tmpfs with the two film projects and installed tools.
import fs from 'node:fs';
import {spawn} from 'node:child_process';
import {join} from 'node:path';
import {performance} from 'node:perf_hooks';
const dir=process.cwd();
const [project,tag]=process.argv.slice(2);
if(!['bs','hf'].includes(project)||!/^\w+$/.test(tag))throw Error('Specify bs or hf and a run label');
const out='/film/'+tag;
const cwd=join(dir,project);
const hf=['node','/film/plugin-cli.mjs','--cli-version','0.10.81','render','--fps','24','--crf','18','--output','picture.mp4'];
const bs=['bash','scripts/bloodshot','render','chain','picture.mp4','--crf','18','--no-audio'];
const mux=['ffmpeg','-v','error','-i','picture.mp4','-i','/film/track.m4a','-i','/film/captions.srt',
  '-map','0:v','-map','1:a','-map','2:s','-c','copy','-c:s','mov_text','-metadata:s:s:0','language=eng','-movflags','+faststart','final.mp4'];
const log=fs.openSync(out+'.log','w');
function snapshot(){
  const files={};
  function visit(path){
    for(const el of fs.readdirSync(path,{withFileTypes:true})){
      const file=join(path,el.name);
      if(el.isDirectory())visit(file);
      else if(el.isFile()){
        const s=fs.statSync(file);
        files[file]=[s.size,s.blocks*512,s.mtimeMs];
      }
    }
  }
  visit('.');
  return files;
}
const free=()=>{const s=fs.statfsSync('.');return s.bsize*s.bfree};
async function run([program,...args]){
  const start=performance.now();
  const child=spawn(program,args,{cwd,stdio:['ignore',log,log]});
  await new Promise((ok,fail)=>{
    child.on('error',fail);
    child.on('exit',(code,sig)=>code===0?ok():fail(Error(program+' failed '+(sig||code))));
  });
  return (performance.now()-start)/1000;
}
if(fs.existsSync(join(cwd,'picture.mp4'))||fs.existsSync(join(cwd,'final.mp4')))throw Error('Use a clean output directory');
const before=snapshot();
const base=free();
let peak=0;
const sample=()=>peak=Math.max(peak,base-free());
const tick=setInterval(sample,100);
const render=await run(project==='bs'?bs:hf);
sample();
const muxTime=await run(mux);
sample();clearInterval(tick);
const after=snapshot();
const extra=Object.keys(after).filter(f=>!before[f] && f!==project+'/final.mp4');
const stats={tag,project,render,muxTime,total:render+muxTime,peak,delivery:after[project+'/final.mp4'][0],
  files:extra.length,allocated:extra.reduce((s,f)=>s+after[f][1],0),picture:after[project+'/picture.mp4'][0],
  net:base-free()-after[project+'/final.mp4'][1]};
console.log(stats);
fs.writeFileSync(out+'.json',JSON.stringify({stats,extra:extra.map(f=>[f,...after[f]])}));
fs.copyFileSync(join(cwd,'final.mp4'),out+'.mp4');
fs.unlinkSync(join(cwd,'picture.mp4'));
fs.unlinkSync(join(cwd,'final.mp4'));
