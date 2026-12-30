const all = (selector) => [...document.querySelectorAll(selector)];
const get = (selector) => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce), (max-height: 600px), (max-width: 350px) and (max-height: 700px)');
const compact = matchMedia('(max-width:760px), (max-aspect-ratio:1/1)');
const clamp = (n) => Math.min(1, Math.max(0, n));
const mix = (a, b, t) => a + (b - a) * t;

const header = get('header');
const toggle = get('.menu-toggle');
const navigation = get('#navigation');
const sectionLinks = all('#navigation a[href^="#"]');
const narrow = matchMedia('(max-width: 920px)');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
document.addEventListener('click', (event) => {
  if (navigation.classList.contains('open') && (!header.contains(event.target) || event.target.closest('a'))) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
header.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});
narrow.addEventListener('change', () => setMenu(false));

const copy = get('.command button');
const caption = copy.querySelector('span');
let resetCopy;
copy.onclick = async () => {
  const command = get('.command code');
  clearTimeout(resetCopy);
  try {
    await navigator.clipboard.writeText(command.textContent);
    caption.textContent = 'Copied';
    copy.classList.add('copied');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(command);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    caption.textContent = 'Selected';
    copy.classList.remove('copied');
  }
  resetCopy = setTimeout(() => {
    caption.textContent = 'Copy';
    copy.classList.remove('copied');
  }, 1800);
};
all('.examples details').forEach((item) => item.addEventListener('toggle', invalidate));

// Orthographic cubes. Each exposed face gets its own shade and edge.
const canvas = get('canvas');
const ctx = canvas.getContext('2d');
let w, h, unit, exclusions;
function resize() {
  const ratio = Math.min(devicePixelRatio, 2);
  w = canvas.clientWidth;
  h = canvas.clientHeight;
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  unit = Math.min(w / (compact.matches ? 36 : 52), h * (compact.matches ? 0.019 : 0.021));
  exclusions = all('h1 span, .hero .lead, small').map((el) => ({
    left: el.offsetLeft,
    right: el.offsetLeft + el.offsetWidth,
    top: el.offsetTop,
    bottom: el.offsetTop + el.offsetHeight,
  }));
}
const palettes = [
  ['#505052', '#09090b', '#29292c', '#77777b'],
  ['#5884ff', '#1646d2', '#092577', '#87adff'],
  ['#ffffff', '#dedee1', '#a7a7ae', '#929298'],
];
function cube(x, y, size, yaw, tilt, colors) {
  const a = Math.cos(yaw) * size,
    b = Math.sin(yaw) * size;
  const s = Math.sin(tilt),
    c = Math.cos(tilt) * size;
  const l = x - (a + b) / 2,
    t = y - (c + (a + b) * s) / 2;
  ctx.lineWidth = Math.min(0.65, size * 0.05);
  ctx.strokeStyle = colors[3];
  function face(x, y, u, v, p, q, color) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + u, y + v);
    ctx.lineTo(x + u + p, y + v + q);
    ctx.lineTo(x + p, y + q);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.stroke();
  }
  face(l, t + b * s, a, a * s, b, -b * s, colors[0]);
  face(l, t + b * s, a, a * s, 0, c, colors[1]);
  face(l + a, t + (a + b) * s, b, -b * s, 0, c, colors[2]);
}

// Seven rows per glyph, encoded in five-bit masks.
const letters = [
  [17, 18, 20, 24, 20, 18, 17],
  [17, 17, 17, 17, 17, 17, 14],
  [31, 4, 4, 4, 4, 20, 8],
  [14, 17, 17, 17, 17, 17, 14],
];
const blocks = [];
for (let row = 0; row < 7; row++) {
  for (let col = 25; col >= 0; col--) {
    const glyph = Math.floor(col / 7);
    if (letters[glyph][row] & (16 >> (col % 7))) blocks.push([col - 12.5, row - 3, glyph]);
  }
}
let seed = 1229;
function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const cloud = Array.from({ length: 320 }, () => ({
  x: random(),
  y: random(),
  z: random(),
  phase: random() * 6.28,
  color: random() < 0.12 ? 1 : random() < 0.64 ? 2 : 0,
})).sort((a, b) => a.z - b.z);
let pointer = 0;
addEventListener('pointermove', (e) => (pointer = e.clientX / w - 0.5));
function draw(time, progress) {
  ctx.clearRect(0, 0, w, h);
  const mobile = compact.matches;
  const center = w * (mobile ? 0.5 : 0.565);
  const mid = h * (mobile ? 0.45 : 0.538);
  const spread = phase(progress, 0, 0.78);
  const sinceLoad = reduced.matches ? 2 : time - started;
  const drift = Math.sin(time * 0.56) * unit * 1.45;
  ctx.save();
  ctx.translate(0, -progress * h);
  for (const [i, p] of cloud.entries()) {
    const right = i % 5 === 0;
    const angle = p.phase + time * (0.42 + p.z * 0.42);
    const y = (p.y - 0.5) * (mobile ? 0.56 : 0.96);
    const width = mobile ? 0.145 : right ? 0.154 : 0.317;
    const x = p.x * (width - Math.abs(y) * 0.21) - 0.03 + 0.045 * Math.sin(angle * 0.65);
    const distance = Math.sin(angle) * unit * 1.15 + pointer * unit * 2 * p.z;
    const px = (right ? 1 - x : x) * w + distance - (right ? -1 : 1) * spread * w * 0.4;
    const py = mid + y * h + Math.cos(angle) * unit * 1.7;
    const size = unit * (0.26 + p.z * 0.84);
    // Fade the cloud around the headline and the assembled wordmark.
    let clearance = Math.max(Math.abs(px - center) - unit * 13, Math.abs(py - mid) - unit * 4);
    for (const rect of exclusions) {
      clearance = Math.min(
        clearance,
        Math.max(rect.left - px, px - rect.right, rect.top - py, py - rect.bottom),
      );
    }
    ctx.globalAlpha = clamp((clearance - size) / unit);
    if (!ctx.globalAlpha) continue;
    if (i % 8 === 0) {
      ctx.strokeStyle = '#1646d280';
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - size * 2, py + size * 2);
      ctx.lineTo(px - size * 4, py + size * 2);
      ctx.stroke();
    }
    cube(px, py, size, 0.7 + 0.63 * Math.sin(angle), 0.57 + 0.5 * Math.cos(angle), palettes[p.color]);
  }
  ctx.globalAlpha = 1;
  // Small groups peel off the incoming cloud and join a letter in sequence.
  if (!mobile && !reduced.matches && progress < 0.22) {
    for (let j = 0; j < 15; j++) {
      const f = (time * 0.27 + j / 15) % 1;
      const p = cloud[j * 5];
      const px = mix(0.115 * w, center - 12 * unit + drift, f);
      const py = mid + (p.y - 0.5) * unit * (12 - 8 * f) + Math.sin(f * Math.PI * 2 + j) * unit;
      ctx.globalAlpha = Math.sin(f * Math.PI) * (1 - progress / 0.22);
      cube(
        px,
        py,
        unit * (0.5 + 0.4 * f),
        0.68 + 0.5 * Math.sin(j + time),
        0.52,
        palettes[j % 4 === 0 ? 1 : 2],
      );
    }
    ctx.globalAlpha = 1;
  }
  for (const [i, [col, row, glyph]] of blocks.entries()) {
    const beat = time * 0.86 + glyph * 1.3;
    const yaw = 0.26 + 0.18 * Math.sin(beat) + pointer * 0.09;
    const tilt = 0.2 + 0.12 * Math.cos(beat);
    const x = center + drift + unit * (col + (col + 10 - glyph * 7) * (Math.cos(yaw) - 1));
    const y =
      mid +
      unit *
        (row * Math.cos(tilt) +
          Math.sin(beat) * 0.31 +
          (col + 10 - glyph * 7) * Math.sin(yaw) * Math.sin(tilt));
    const p = cloud[i];
    const delay = 0.12 * glyph + 0.22 * p.y;
    const gather = phase(sinceLoad, delay, 0.86 + delay);
    const scatter = phase(progress, 0.02 + p.z * 0.16, 0.6);
    const amount = 1 - gather * (1 - scatter);
    const out = progress > 0.02;
    cube(
      mix(x, out ? p.x * w : w * p.x * 0.2, amount),
      mix(y, out ? (p.y - 0.25) * h : p.y * h, amount),
      unit * 0.963,
      mix(yaw, p.phase / 5, amount),
      mix(tilt, p.z, amount),
      palettes[0],
    );
  }
  ctx.restore();
}

const started = performance.now() / 1000;
const hero = all('h1 span');
const language = get('#language');
const runtime = get('#runtime');
const layers = all('.stage-names span');
const steps = all('#runtime li');
steps.forEach((step, i) => (step.value = i + 1));
if (!reduced.matches) {
  hero.forEach((line, i) => {
    const label = line.firstChild;
    const text = label.data;
    line.setAttribute('aria-hidden', 'true');
    const timer = setInterval(() => {
      const count = Math.floor((performance.now() - start) / 48) - i * 2;
      label.data = [...text]
        .map((ch, j) => (j < count ? ch : '01+*/{}'[Math.floor(Math.random() * 7)]))
        .join('');
      if (count >= text.length || reduced.matches) {
        clearInterval(timer);
        label.data = text;
        scatter(line);
        invalidate();
      }
    }, 48);
    const start = performance.now();
  });
}
const words = [];
for (const node of [...get('#language h2').childNodes]) {
  const parent = node.nodeType === 3 ? node : node.firstChild;
  const spans = parent.textContent.split(/(\s+)/).map((word) => {
    if (!word.trim()) return word;
    const span = document.createElement('span');
    span.textContent = word;
    words.push(span);
    return span;
  });
  parent.replaceWith(...spans);
}
function scatter(line) {
  const text = line.firstChild;
  text.replaceWith(
    ...[...text.data].map((char) => {
      const span = document.createElement('b');
      span.textContent = char === ' ' ? '\u00a0' : char;
      return span;
    }),
  );
}
const ease = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t));
const phase = (value, start, end) => ease((value - start) / (end - start));
const blue = '#1646d2';
const light = '#86a6ff';
const fan = get('#fan');
const labels = all('.nodes span');
const copyLines = all('#fan p');
const replay = get('#replay');
const panel = get('.replay-body');
const choices = all('.choices button');
const records = all('.details article');

const network = get('#network');
const examples = get('#examples');
const tools = get('#tools');
const install = get('#install');
const rail = all('.rail p');
rail.forEach((item, i) => { item.dataset.step = '0' + (i + 1); });
const paths = all('.branches path');
const period = get('h1 i');
let origin,
  selected = -1;
function choose(index) {
  if (selected === index) return;
  selected = index;
  panel.style.setProperty('--step', index);
  choices.forEach((choice, i) => {
    choice.setAttribute('aria-pressed', i === index);
    records[i].hidden = i !== index;
  });
}
choices.forEach((choice, i) => {
  choice.onclick = () => {
    choose(i);
    if (!reduced.matches)
      scrollTo({
        top: replay.offsetTop + (replay.offsetHeight - h) * (i + 0.5) / 4,
        behavior: 'instant',
      });
  };
});
paths.forEach((path) => path.setAttribute('pathLength', 1));

// Coordinates are relative to the pinned viewport. Each scene inherits the
// previous one's endpoint so that reverse scrolling retraces the same route.
function line(points, amount = 1, color = blue, width = 1.2) {
  if (amount <= 0) return;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (let i = 1; i < points.length; i++) {
    const f = clamp(amount * (points.length - 1) - i + 1);
    ctx.lineTo(mix(points[i - 1][0], points[i][0], f), mix(points[i - 1][1], points[i][1], f));
    if (f < 1) break;
  }
  ctx.stroke();
}
function dot(x, y, r = 5, color = blue) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = color + '66';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.5, 0, Math.PI * 2);
  ctx.stroke();
}

// Rotate voxel centers and faces in the same basis. Draw the far faces first.
function project(x, y, z, size, yaw, tilt) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw);
  const depth = x * s - z * c;
  return [
    (x * c + z * s) * size,
    (y * Math.cos(tilt) + depth * Math.sin(tilt)) * size,
    depth * Math.cos(tilt) - y * Math.sin(tilt),
  ];
}
function paint(voxels) {
  voxels.sort((a, b) => a.depth - b.depth);
  for (const v of voxels) {
    cube(
      v.x,
      v.y,
      v.size,
      ((v.angle % quarterTurn) + quarterTurn) % quarterTurn,
      v.tilt,
      palettes[v.color],
    );
  }
}
const quarterTurn = Math.PI / 2;
function voxel(list, center, coord, size, angle, tilt, color = 2) {
  const [x, y, depth] = project(...coord, size, angle, tilt);
  list.push({ x: center[0] + x, y: center[1] + y, depth, size: size * 0.976, angle, tilt, color });
}

function thread(y, time) {
  const x = w * (compact.matches ? 0.94 : 0.745);
  const fall = phase(y, 0, 1);
  const fork = phase(y, 1.82, 2.16);
  const gather = phase(y, 2.0, 2.65);
  const bend = [x, h * (0.76 - (y - 1.82) * 1.15)];
  const end = [mix(x, w * 0.5, gather), mix(h * 0.76, h * 0.5, gather)];
  if (y < 1.82) {
    end[0] = mix(origin[0], x, fall);
    end[1] = mix(origin[1], h * (0.34 + 0.42 * phase(y, 0.8, 1.78)), fall);
    const start = [mix(origin[0], x, phase(y, 0.8, 1.35)), origin[1] - y * h];
    line([start, end]);
  } else {
    line([[x, -5], bend, end]);
    for (const [dx, dy] of [
      [-1, 0],
      [0.44, 0.35],
      [-0.68, 0.7],
      [0.55, -0.26],
    ]) {
      const tip = [bend[0] + dx * w * fork, bend[1] + dy * h * fork];
      line([bend, tip], 1, blue, 0.9);
      if (fork > 0) dot(...tip, 2.5);
    }
    dot(...bend);
  }
  dot(...end, 4.5 + Math.sin(time * 4) * 0.65);
}

function branches(t, time, layoutChanged) {
  const mobile = compact.matches;
  const rise = phase(t, 0.65, 1.34);
  const split = phase(t, 1.02, 2.05);
  const fade = clamp(t - 2.6);
  const root = [w * 0.5, h * mix(0.5, mobile ? 0.285 : 0.234, rise) - fade * h];
  const size = Math.min(w * (mobile ? 0.026 : 0.016), h * 0.026);
  const turn = 0.52 + t * 1.4;
  const start = phase(t, -0.06, 0.57);
  const voxels = [];
  const points = mobile
    ? [
        [0.12, 0.48],
        [0.4, 0.51],
        [0.89, 0.48],
        [0.21, 0.745],
        [0.58, 0.785],
        [0.82, 0.745],
      ]
    : [
        [0.125, 0.48],
        [0.27, 0.63],
        [0.42, 0.724],
        [0.58, 0.724],
        [0.73, 0.63],
        [0.875, 0.48],
      ];
  const angle = time * 0.32 + turn * (1 - split) + split * 0.68;
  const tilt = 0.51 + 0.12 * Math.sin(time * 0.76);
  line([[w * mix(mobile ? 0.94 : 0.745, 0.5, phase(t, 0, 0.45)), -h * 0.48], root]);
  dot(...root);
  for (let group = 0; group < 6; group++) {
    const [u, v] = points[group];
    const dest = [u * w, v * h - fade * h];
    const travel = phase(t, 1.02 + 0.035 * group, 1.89 + 0.035 * group);
    line([root, dest], travel, blue, 1);
    if (layoutChanged) {
      const label = labels[group];
      label.style.left = dest[0] + 'px';
      label.style.top = v * h + size * 3.4 + 'px';
      label.style.opacity = phase(split, 0.94, 1);
    }
    for (let n = 0; n < 36; n++) {
      const p = cloud[group * 36 + n];
      const src = project((n % 6) - 2.5, group - 2.5, Math.floor(n / 6) - 2.5, size, angle, tilt);
      const spin = angle + group * travel;
      const step = phase(t, 1.02 + 0.035 * group + p.x * 0.1, 1.89 + 0.035 * group);
      const arc = Math.sin(step * Math.PI);
      // Six different silhouettes unfold from the six slices of the cube.
      let a = (n % 3) - 1,
        b = (Math.floor(n / 3) % 4) - 1.5,
        c = Math.floor(n / 12) - 1;
      if (group === 0) {
        a *= 1.35;
        c *= 1.35;
      }
      if (group === 1) {
        b += a * 1.2;
      }
      if (group === 2) {
        a += Math.sign(b) * 0.95;
      }
      if (group === 3) {
        b *= 1.45;
      }
      if (group === 4) {
        a *= 1.85;
        b *= 1.28;
      }
      if (group === 5) {
        c += Math.abs(b) * 1.6;
      }
      const end = project(a, b, c, size * 0.8, spin, tilt);
      voxels.push({
        x:
          mix(root[0] + src[0], dest[0] + end[0], step) + (p.x - 0.5) * size * (arc * 6 + (1 - start) * 16),
        y:
          mix(root[1] + src[1], dest[1] + end[1], step) + (p.y - 0.5) * size * (arc * 6 + (1 - start) * 16),
        depth: mix(src[2], end[2], step),
        size: size * start * (0.971 - 0.2 * step),
        angle: spin + arc * p.phase,
        tilt,
        color: group === 3 && n % 6 === 0 ? 1 : 2,
      });
    }
  }
  if (start > 0) paint(voxels);
}

function graph(t, time) {
  const mobile = compact.matches;
  const build = phase(t, -0.08, 0.56);
  const join = phase(t, 0.35, 2.05);
  const leave = phase(t, 2.2, 3.12);
  const center = [w * 0.5, h * (mobile ? 0.616 : 0.55) - leave * h * 0.56];
  const unit = Math.min(w * (mobile ? 0.024 : 0.014), h * 0.027) * build * (1 - leave);
  const voxels = [];
  const yaw = time * 0.38 + t * 0.85;
  const tilt = 0.55 + 0.13 * Math.sin(time * 0.7);
  const spread = 1 + 2.8 * (1 - build) + leave * 4;
  const drop = phase(t, -0.91, -0.08);
  const head = [center[0], mix(h * 0.2, center[1], drop)];
  if (t < -0.08) {
    line([[w * 0.5, h * 0.2 * (1 - drop)], head]);
    dot(...head, 4);
    return;
  }
  line([[center[0], -5], center], 1 - build);
  for (let i = 0; i < 125; i++) {
    const coord = [(i % 5) - 2, (Math.floor(i / 5) % 5) - 2, Math.floor(i / 25) - 2];
    voxel(
      voxels,
      center,
      coord.map((a) => a * spread),
      unit,
      yaw,
      tilt,
      i % 19 === 0 ? 1 : 2,
    );
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6 + 0.19;
    const reach = phase(t, 0.07 + i * 0.035, 0.72 + i * 0.035) * (1 - leave);
    const dx = Math.cos(a) * w * 0.411 * reach,
      dy = Math.sin(a) * h * (mobile ? 0.155 : 0.207) * reach;
    const pos = [center[0] + dx, center[1] + dy];
    const bend = (1 - join) * h * 0.042 * Math.sin(i * 4 + time * 0.46);
    const route = [
      center,
      [center[0] + dx * 0.38, center[1] + dy * 0.38 + bend],
      [pos[0] - dx * 0.25, pos[1] - dy * 0.25 - bend * 0.68],
      pos,
    ];
    line(route, 1, blue, 0.95);
    const f = (time * 0.52 + i * 0.33) % 1;
    if (reach > 0.5) {
      const k = Math.floor(f * 3);
      const coord = route[k].map((v, j) => mix(v, route[k + 1][j], f * 3 - k));
      dot(...coord, 2);
    }
    for (let n = 0; n < 8; n++) {
      const coord = [(n % 2) - 0.5, ((n >> 1) % 2) - 0.5, (n >> 2) - 0.5];
      const gap = 1 + (1 - join) * (i % 3);
      voxel(
        voxels,
        pos,
        coord.map((x) => x * gap),
        unit * reach * 0.77,
        yaw + i,
        0.48,
        i % 4 === 1 ? 0 : 2,
      );
    }
  }
  paint(voxels);
}

function machine(stage, time, offset) {
  const size = Math.min(w * (compact.matches ? 0.047 : 0.035), h * 0.054);
  const root = [w * 0.5, h * (compact.matches ? 0.53 : 0.51) + offset];
  const yaw = time * 0.31 + stage * 3;
  const tilt = 0.5 + 0.14 * Math.cos(stage * 4);
  const voxels = [];
  const index = Math.min(3, Math.floor(stage * 4));
  const f = phase((stage * 4) % 1, 0.5, 1);
  for (let i = 0; i < 64; i++) {
    const x = (i % 4) - 1.5,
      y = (Math.floor(i / 4) % 4) - 1.5,
      z = Math.floor(i / 16) - 1.5;
    const forms = [
      [x, y, z],
      [x * (y + 2.5) * 0.65, y * 1.65, z * 0.78],
      [x * 1.3, y * 1.88, z * 1.3],
      [Math.cos(i * 0.39) * 2.5, (i - 31.5) * 0.1, Math.sin(i * 0.39) * 2.5],
    ];
    const at = forms[index].map((v, j) => mix(v, forms[Math.min(3, index + 1)][j], f));
    voxel(voxels, root, at, size, yaw, tilt, i % 4 === index ? 1 : 2);
  }
  line([[root[0], offset + (compact.matches ? 0.34 * h : 0)], root], 1, light);
  line([root, [root[0], offset + (compact.matches ? 0.74 * h : h)]], 1, light);
  paint(voxels);
}

function layout() {
  const still = reduced.matches;
  const box = runtime.getBoundingClientRect();
  const intro = language.getBoundingClientRect();
  const ft = (scrollY - fan.offsetTop) / h;
  const rt = (scrollY - replay.offsetTop) / h;
  const replayProgress = clamp(-replay.getBoundingClientRect().top / Math.max(1, replay.offsetHeight - h));
  const nt = (scrollY - network.offsetTop) / h;
  const toolsBox = get('.branches').getBoundingClientRect();
  header.classList.toggle('scrolled', scrollY > 10);
  header.classList.toggle('inverse', box.top < header.offsetHeight);
  const current = [language, replay, runtime, examples, tools, install].filter(
    (section) => section.getBoundingClientRect().top <= header.offsetHeight + 1
  ).pop();
  for (const link of sectionLinks) {
    const activeLink = current && link.hash === '#' + current.id;
    if (activeLink && !link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
    if (!activeLink && link.hasAttribute('aria-current')) link.removeAttribute('aria-current');
  }
  const stage = clamp(-box.top / Math.max(1, box.height - h));
  const active = Math.min(3, Math.floor(stage * 4));
  layers.forEach((layer, i) => {
    layer.classList.toggle('lit', i === active);
    steps[i].hidden = !still && i !== active;
  });
  const y = scrollY / h;
  const reveal = still ? 1 : clamp((h * 0.42 - intro.top) / h / 1.16);
  words.forEach((word, i) => (word.style.opacity = 0.21 + 0.79 * clamp(reveal * (words.length + 2) - i)));
  hero.forEach((el, i) => {
    el.style.opacity = still ? 1 : 1 - phase(y, 0.28, 0.75);
    [...el.children].forEach((letter, j) => {
      if (letter === period) return;
      const p = cloud[i * 12 + j],
        f = still ? 0 : phase(y, p.z * 0.25, 0.78);
      letter.style.transform =
        'translate(' +
        (p.x - 0.5) * 70 * f +
        'vw,' +
        (p.y - 0.25) * 52 * f +
        'vh) rotate(' +
        (p.z - 0.5) * 320 * f +
        'deg)';
    });
  });
  const rise = phase(ft, 0.65, 1.34);
  period.style.visibility = still ? 'visible' : 'hidden';
  labels.forEach((label) => (label.hidden = ft < 0 || ft >= 3.6));
  copyLines.forEach((p, i) => {
    p.style.top = compact.matches
      ? mix(i ? 0.745 : 0.21, 0.12, rise) * 100 + '%'
      : mix(0.455, 0.16, rise) * 100 + '%';
    const fade = compact.matches && i === 1 ? 1 - phase(ft, 0.51, 0.74) : 1 - phase(ft, 2.56, 2.93);
    p.style.opacity = still ? 1 : phase(ft, -0.19, 0.16) * fade;
  });
  const enter = still ? 1 : phase(rt, -0.55, 0);
  panel.style.transform = 'translateY(' + (1 - enter) * 32 + 'px)';
  panel.style.opacity = enter;
  const settle = still ? 1 : phase(nt, -0.69, 0.32);
  all('#network h2 span').forEach((span, i) => {
    const distance = (1 - settle) * [0.06, 0.19, 0.34, 0.51][i];
    span.style.transform = 'translate(' + distance * (compact.matches ? 18 : 48) + 'vw,' + distance * 60 + 'vh)';
  });
  get('#network .lead').style.opacity = settle;
  if (!still) choose(Math.min(3, Math.floor(replayProgress * 4)));
  else if (selected < 0) choose(0);
  const progress = still ? 1 : clamp((nt - 0.14) / 1.98);
  get('.rail').style.setProperty('--progress', progress * 100 + '%');
  rail.forEach((item, i) => {
    item.classList.toggle('lit', i <= progress * 5);
    item.classList.toggle('current', i === Math.min(4, Math.floor(progress * 5)));
  });
  const trail = still ? 1 : clamp(((h - toolsBox.top) / h) * 1.95);
  paths.forEach((path) => {
    path.style.strokeDasharray = 1;
    path.style.strokeDashoffset = 1 - trail;
  });
  const toolsVisible = toolsBox.top < h && toolsBox.bottom > 0;
  canvas.classList.toggle('over-tools', toolsVisible && !still);
  return { y, ft, rt, nt, stage, box, toolsVisible, toolsBox, trail };
}

let frame,
  dirty = true,
  state;
function render(now) {
  frame = 0;
  if (document.hidden) return;
  const layoutChanged = dirty;
  if (dirty) {
    state = layout();
    dirty = false;
  }
  ctx.clearRect(0, 0, w, h);
  if (reduced.matches) {
    if (h > 600 || (h >= 540 && w <= 500)) draw(0, 0);
    return;
  }
  const { y, ft, rt, nt, stage, box, toolsVisible, toolsBox, trail } = state;
  const time = now / 1000;
  if (y < 1) draw(time, y);
  if (ft < 0) thread(y, time);
  else if (rt < 0) branches(ft, time, layoutChanged);
  else if (nt > -0.91 && box.top > 0) graph(nt, time);
  if (box.top < h && box.bottom > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, box.top, w, box.height);
    ctx.clip();
    machine(stage, time, Math.max(0, box.top) + Math.min(0, box.bottom - h));
    ctx.restore();
  }
  if (toolsVisible && trail > 0.3) {
    const voxels = [];
    const center = [w * 0.5, toolsBox.top + toolsBox.height * 0.625];
    const size = Math.min(w * 0.035, h * 0.022) * phase(trail, 0.3, 0.78);
    for (let i = 0; i < 27; i++) {
      voxel(
        voxels,
        center,
        [(i % 3) - 1, (Math.floor(i / 3) % 3) - 1, Math.floor(i / 9) - 1],
        size,
        time * 0.55 + trail * 2,
        0.55,
        i === 13 ? 1 : 2,
      );
    }
    paint(voxels);
  }
  if (toolsVisible || rt < 0 || (nt > -0.91 && box.bottom > 0)) frame = requestAnimationFrame(render);
}
function invalidate() {
  dirty = true;
  if (!frame) frame = requestAnimationFrame(render);
}
function refresh() {
  resize();
  const parent = period.parentElement;
  origin = [
    parent.offsetLeft + period.offsetLeft + period.offsetWidth / 2,
    parent.offsetTop + period.offsetTop + period.offsetHeight / 2,
  ];
  invalidate();
}
addEventListener('resize', refresh);
reduced.onchange = refresh;
document.addEventListener('visibilitychange', refresh);
addEventListener('scroll', () => {
  if (navigation.classList.contains('open')) setMenu(false);
  invalidate();
}, { passive: true });
refresh();
document.fonts.ready.then(refresh);
