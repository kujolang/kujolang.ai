const all = selector => [...document.querySelectorAll(selector)];
const get = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const compact = matchMedia('(max-width:760px), (max-aspect-ratio:1/1)');
const clamp = n => Math.min(1, Math.max(0, n));
const mix = (a,b,t) => a + (b-a)*t;

const buttons = all('[aria-controls]');
function select(button) {
  for (const item of buttons) {
    item.setAttribute('aria-pressed', item === button);
    document.getElementById(item.getAttribute('aria-controls')).hidden = item !== button;
  }
}
buttons.forEach(button => button.onclick = () => select(button));
select(buttons[0]);
const copy = get('.command button');
copy.onclick = async () => {
  const command = get('.command code');
  try {
    await navigator.clipboard.writeText(command.textContent);
    copy.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(command);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    copy.textContent = 'Selected';
  }
  setTimeout(() => copy.textContent = 'Copy', 1800);
};

// Orthographic cubes. Each exposed face gets its own shade and edge.
const canvas = get('canvas');
const ctx = canvas.getContext('2d');
let w,h,unit,exclusions;
function resize() {
  const ratio = Math.min(devicePixelRatio, 2);
  w = canvas.clientWidth;
  h = canvas.clientHeight;
  canvas.width = w*ratio;
  canvas.height = h*ratio;
  ctx.setTransform(ratio,0,0,ratio,0,0);
  unit = Math.min(w/(compact.matches ? 36 : 52),h*(compact.matches ? .019 : .021));
  exclusions = all('h1 span, .hero .lead, small').map(el => ({
    left: el.offsetLeft, right: el.offsetLeft+el.offsetWidth,
    top: el.offsetTop, bottom: el.offsetTop+el.offsetHeight
  }));
}
const palettes = [
  ['#505052','#09090b','#29292c','#77777b'],
  ['#5884ff','#1646d2','#092577','#87adff'],
  ['#ffffff','#dedee1','#a7a7ae','#929298']
];
function cube(x,y,size,yaw,tilt,colors) {
  const a = Math.cos(yaw)*size, b = Math.sin(yaw)*size;
  const s = Math.sin(tilt), c = Math.cos(tilt)*size;
  const l = x-(a+b)/2, t = y-(c+(a+b)*s)/2;
  ctx.lineWidth = Math.min(.65,size*.05);
  ctx.strokeStyle = colors[3];
  function face(x,y,u,v,p,q,color) {
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x+u,y+v);
    ctx.lineTo(x+u+p,y+v+q);
    ctx.lineTo(x+p,y+q);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.stroke();
  }
  face(l,t+b*s,a,a*s,b,-b*s,colors[0]);
  face(l,t+b*s,a,a*s,0,c,colors[1]);
  face(l+a,t+(a+b)*s,b,-b*s,0,c,colors[2]);
}

// Seven rows per glyph, encoded in five-bit masks.
const letters = [[17,18,20,24,20,18,17],[17,17,17,17,17,17,14],
                 [31,4,4,4,4,20,8],[14,17,17,17,17,17,14]];
const blocks = [];
for (let row=0; row<7; row++) {
  for (let col=25; col>=0; col--) {
    const glyph = Math.floor(col/7);
    if (letters[glyph][row] & (16 >> (col%7))) blocks.push([col-12.5,row-3,glyph]);
  }
}
let seed = 1229;
function random() {
  seed = seed*16807 % 2147483647;
  return seed/2147483647;
}
const cloud = Array.from({length:320}, () => ({
  x:random(), y:random(), z:random(), phase:random()*6.28,
  color:random()<.12 ? 1 : random()<.64 ? 2 : 0
})).sort((a,b) => a.z-b.z);
let pointer = 0;
canvas.onpointermove = e => pointer = e.clientX/w - .5;
function draw(time,progress) {
  ctx.clearRect(0,0,w,h);
  const mobile = compact.matches;
  const center = w*(mobile ? .5 : .565);
  const mid = h*(mobile ? .45 : .538);
  const spread = progress*progress;
  for (const [i,p] of cloud.entries()) {
    const right = i%5 === 0;
    const angle = p.phase + time*(.26+p.z*.15);
    const y = (p.y-.5)*(mobile ? .56 : .96);
    const width = mobile ? .145 : right ? .154 : .317;
    const x = (p.x*(width-Math.abs(y)*.21)-.03);
    const distance = Math.sin(angle)*unit*1.15 + pointer*unit*2*p.z;
    const px = (right ? 1-x : x)*w + distance - (right ? -1 : 1)*spread*w*.4;
    const py = mid + y*h + Math.cos(angle)*unit*1.7;
    const size = unit*(.26+p.z*.84);
    // Fade the cloud around the headline and the assembled wordmark.
    let clearance = Math.max(Math.abs(px-center)-unit*13,Math.abs(py-mid)-unit*4);
    for (const rect of exclusions) {
      clearance = Math.min(clearance,Math.max(rect.left-px,px-rect.right,rect.top-py,py-rect.bottom));
    }
    ctx.globalAlpha = clamp((clearance-size)/unit);
    if (!ctx.globalAlpha) continue;
    if (i%8 === 0) {
      ctx.strokeStyle = '#1646d280';
      ctx.beginPath();
      ctx.moveTo(px,py);
      ctx.lineTo(px-size*2,py+size*2);
      ctx.lineTo(px-size*4,py+size*2);
      ctx.stroke();
    }
    cube(px,py,size,.7+.63*Math.sin(angle),.57+.5*Math.cos(angle),palettes[p.color]);
  }
  ctx.globalAlpha = 1;
  for (const [i,[col,row,glyph]] of blocks.entries()) {
    const phase = time*.86+glyph*1.3;
    const yaw = .26+.18*Math.sin(phase)+pointer*.09;
    const tilt = .2+.12*Math.cos(phase);
    const x = center+unit*(col+(col+10-glyph*7)*(Math.cos(yaw)-1));
    const y = mid+unit*(row*Math.cos(tilt)+Math.sin(phase)*.31+(col+10-glyph*7)*Math.sin(yaw)*Math.sin(tilt));
    const p = cloud[i];
    cube(mix(x,p.x*w,spread),mix(y,p.y*h,spread),unit*.963,
      mix(yaw,p.phase/5,spread),mix(tilt,p.z,spread),palettes[0]);
  }
}

const hero = all('h1 span');
const language = get('#language');
const runtime = get('#runtime');
const layers = all('.stack div');
const steps = all('li');
steps.forEach((step,i) => step.value = i+1);
if (!reduced.matches) {
  hero.forEach((line,i) => {
    const label = line.firstChild;
    const text = label.data;
    line.setAttribute('aria-hidden','true');
    const timer = setInterval(() => {
      const count = Math.floor((performance.now()-start)/48) - i*2;
      label.data = [...text].map((ch,j) => j<count ? ch : '01+*/{}'[Math.floor(Math.random()*7)]).join('');
      if (count >= text.length || reduced.matches) {
        clearInterval(timer);
        label.data = text;
      }
    },48);
    const start = performance.now();
  });
}
const words = [];
for (const node of [...get('#language h2').childNodes]) {
  const parent = node.nodeType === 3 ? node : node.firstChild;
  const spans = parent.textContent.split(/(\s+)/).map(word => {
    if (!word.trim()) return word;
    const span = document.createElement('span');
    span.textContent = word;
    words.push(span);
    return span;
  });
  parent.replaceWith(...spans);
}
function update() {
  const still = reduced.matches;
  const progress = clamp(scrollY/h);
  get('header').classList.toggle('scrolled',scrollY>10);
  hero.forEach((line,i) => {
    line.style.transform = still ? '' : 'translateX('+progress*(i%2 ? 75 : -75)+'vw)';
    line.style.opacity = still ? 1 : clamp(1-progress*2);
  });
  const rect = language.getBoundingClientRect();
  const reveal = still ? 1 : clamp((h*.45-rect.top)/rect.height*1.48);
  words.forEach((word,i) => word.style.opacity = .23+.77*clamp(reveal*(words.length+2)-i));
  get('.wire').style.height = 15+reveal*76+'%';
  const bounds = runtime.getBoundingClientRect();
  const stage = still ? 0 : clamp(-bounds.top/Math.max(1,bounds.height-h));
  const active = Math.min(3,Math.floor(stage*4));
  layers.forEach((layer,i) => {
    layer.style.zIndex = 4-i;
    layer.style.setProperty('--offset', ((i-1.5)*32+Math.sin(stage*Math.PI*3-i)*5)+'%');
    layer.classList.toggle('active',i===active);
    steps[i].hidden = !still && i!==active;
  });
  if (scrollY < h) draw(still ? 0 : performance.now()/1000,still ? 0 : progress);
}
let frame;
function animate(time) {
  if (reduced.matches || scrollY>=h || document.hidden) return;
  draw(time/1000,clamp(scrollY/h));
  frame = requestAnimationFrame(animate);
}
function refresh() {
  cancelAnimationFrame(frame);
  resize();
  update();
  frame = requestAnimationFrame(animate);
}
addEventListener('resize',refresh);
reduced.onchange = refresh;
document.addEventListener('visibilitychange',refresh);
addEventListener('scroll',() => {
  cancelAnimationFrame(frame);
  update();
  frame = requestAnimationFrame(animate);
}, {passive:true});
refresh();
document.fonts.ready.then(refresh);
