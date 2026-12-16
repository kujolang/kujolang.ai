import {mkdirSync,readFileSync,renameSync} from 'node:fs'
import {execFileSync} from 'node:child_process'

const {projects,outro} = JSON.parse(readFileSync('film/cues.json'))
const cues = [{slug:'intro',start:1},...projects,{slug:'outro',start:outro+1}]
const frames = cues.map(p=>Math.round((p.start+(p.duration||0)/2)*24))
mkdirSync('cards',{recursive:true})
execFileSync('ffmpeg',['-loglevel','error','-y','-i','Kujo.mp4','-vf',
  "select='"+frames.map(n=>'eq(n,'+n+')').join('+')+"'",
  '-fps_mode','vfr','-q:v','1','cards/still-%03d.jpg'])
cues.forEach((p,i)=>renameSync('cards/still-'+String(i+1).padStart(3,'0')+'.jpg',
  'cards/'+String(i).padStart(2,'0')+'-'+p.slug+'.jpg'))
