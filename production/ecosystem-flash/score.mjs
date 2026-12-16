import {writeFileSync} from 'node:fs'

// A sixteenth-note pocket at 120 BPM. All note starts sit on the frame grid.
export default function score(file,end,length){
  const rate=48000, samples=new Float32Array(rate*length), tau=2*Math.PI
  let seed=19
  const noise=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/2147483648)-1
  function voice(at,duration,volume,fn){
    for(let i=0;i<duration*rate;i++){
      const t=i/rate
      samples[Math.round(at*rate)+i]+=volume*fn(t)*Math.min(1,t*600)*Math.exp(-5*t/duration)
    }
  }
  function note(at,midi,duration,volume){
    const f=tau*440*2**((midi-69)/12)
    voice(at,duration,volume,t=>Math.sin(t*f)+.27*Math.sin(t*2*f)+.13*Math.sin(t*3*f))
  }
  const motif=[74,81,86,88,90,88,81,78]
  for(let i=0;i<8;i++) note(i*.25,motif[i],.45,.17)
  for(let i=0;i<(end-2)*4;i++){
    const t=2+i/4, root=[38,34,41,36][Math.floor(i/8)%4]
    if(i%4===0 || i%8===5) voice(t,.39,.53,s=>Math.sin(tau*(54*s+2.6*(1-Math.exp(-43*s)))))
    if(i%4===2) voice(t,.18,.28,s=>noise()+.32*Math.sin(1150*s))
    voice(t,.055,i%2?.11:.06,()=>noise())
    if(i%8===7) voice(t+.125,.07,.07,()=>noise())
    if([0,3,4,6].includes(i%8)) note(t,root+(i%8===3?12:0),.56,.31)
    if(i%2 || i%8===0) note(t,motif[(i+2*Math.floor(i/8))%8]-(i%16<8?12:0),.32,.14)
  }
  ;[38,57,62,66,69,76].forEach((m,i)=>note(end+i*.083333333,m,2,.22))
  const wav=Buffer.alloc(44+samples.length*2)
  wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8)
  wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22)
  wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*2,28);wav.writeUInt16LE(2,32)
  wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(wav.length-44,40)
  samples.forEach((v,i)=>wav.writeInt16LE(Math.round(30100*Math.tanh(v)),44+2*i))
  writeFileSync(file,wav)
}
