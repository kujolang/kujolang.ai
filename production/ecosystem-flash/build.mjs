import { readFileSync as read, writeFileSync as write, readdirSync, mkdirSync, copyFileSync as copy } from 'node:fs'
import { createRequire } from 'node:module'
import score from './score.mjs'

const source = '../../content/ecosystem/'
const out = 'film/assets/'
mkdirSync(out+'fonts', {recursive:true})
for (const name of ['DepartureMono-Regular.woff2','DepartureMono-LICENSE.txt'])
  copy('../../assets/sitekit/fonts/'+name, out+'fonts/'+name)
copy('../../assets/images/kujo-logomark.svg', out+'mark.svg')
copy('../../assets/images/ecosystem-distributed-tools.webp', out+'cover.webp')
copy(createRequire(import.meta.url).resolve('gsap/dist/gsap.min.js'), out+'gsap.min.js')

const projects = readdirSync(source).filter(f=>f.endsWith('.md')).sort().map(file=>{
  const data = read(source+file,'utf8').split('---')[1]
  const field = key => data.match(new RegExp('^'+key+': (.+)$','m'))[1].replace(/^"|"$/g,'')
  const slug = field('custom_url'), name = field('title'), image = field('featured_image')
  if (!/^[a-z0-9-]+$/.test(slug) || /[<>&]/.test(name)) throw Error(file)
  copy('../..'+image,out+slug+'.webp')
  return {slug,name,image,section:field('section')}
})
const first = ['eval','spec','dispatch','watchdog']
const groups = ['Primitives','Tooling','Showcase','Factories']
const order = p => first.includes(p.slug) ? first.indexOf(p.slug)-10 : groups.indexOf(p.section)
projects.sort((a,b)=>order(a)-order(b))
const count = projects.length
let time = 2
const pad = n=>String(n).padStart(2,'0')
const clip = (id,start,duration,content)=>`<section class="clip" id="${id}" data-start="${start}" data-duration="${duration}" data-track-index="0">${content}</section>`
const cards = projects.map((p,i)=>{
  p.start = time
  p.duration = p.name.length>12 ? .5 : .25
  time += p.duration
  const size = Math.min(154,Math.floor(1460/p.name.length))
  return clip('project-'+p.slug,p.start,p.duration,`
    <header><img src="assets/mark.svg" alt="">Kujo <span>/ ${p.section}</span><b>${pad(i+1)} / ${count}</b></header>
    <img class="art" src="assets/${p.slug}.webp" alt="">
    <div class="band" style="font-size:${size}px">${p.name}</div>
    <footer><div style="width:${100*(i+1)/count}%"></div></footer>`)
}).join('\n')
const bumper = (id,start,duration,line)=>clip(id,start,duration,`
  <img class="cover" src="assets/cover.webp" alt="">
  <div class="paper">
    <div class="lock"><img src="assets/mark.svg" alt=""><div><strong>Kujo</strong></div></div>
    <div class="caption">${line}</div>
  </div>`)
const length = time+2.5
write('film/cues.json',JSON.stringify({projects,outro:time,length},null,2))
write('film/index.html',`<!doctype html>
<html><head><meta charset="utf-8"><title>Kujo • Ecosystem</title>
<script src="assets/gsap.min.js"></script><style>${read('style.css')}</style></head>
<body><main id="film" data-composition-id="film" data-start="0" data-width="1080" data-height="1080" data-fps="24" data-duration="${length}">
${bumper('intro',0,2,'Meet the Kujo ecosystem')}
${cards}
${bumper('outro',time,2.5,'kujolang.ai/ecosystem')}
<audio id="score" class="clip" data-start="0" data-duration="${length}" data-track-index="1" src="assets/score.wav"></audio>
</main><script>
const tl=gsap.timeline({paused:true})
function brand(id,t){
  const el=s=>id+' '+s
  tl.from(el('.lock img'),{scale:.55,rotation:-90,duration:.32,ease:'back.out(1.45)'},t)
    .from(el('.lock'),{x:161,duration:.38,ease:'power3.inOut'},t+.16)
    .from(el('strong'),{xPercent:-105,duration:.33,ease:'power3.out'},t+.27)
    .from(el('.caption'),{clipPath:'inset(0 100% 0 0)',duration:.4,ease:'steps(22)'},t+.46)
    .fromTo(el('.cover'),{scale:1.09},{scale:1,duration:2,ease:'power2.out'},t)
}
brand('#intro',0)
brand('#outro',${time})
tl.to('#intro .paper',{scaleY:.48,duration:.16,ease:'power3.in'},1.84)
tl.to('#intro .paper > div',{opacity:0,duration:.08},1.84)
tl.set('#outro',{opacity:1},${length})
window.__timelines=window.__timelines||{}
window.__timelines.film=tl
</script></body></html>`)
score(out+'score.wav',time,length)
console.log(count,'projects,',length,'seconds')
