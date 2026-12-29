// Run in a scratch copy of chain after the common media preparation.
import { readFileSync as read, writeFileSync as write } from "node:fs";
const source = read("film.mjs", "utf8");
const body = source.slice(source.indexOf("const canvas"),source.indexOf("if (process.argv"))
  .replace("createCanvas(1920, 1080)",'document.querySelector("canvas")')
  .replaceAll(/JSON\.parse\(readFileSync\("([^"]+)"\)\)/g, (_, file) => JSON.stringify(JSON.parse(read(file))))
  .replace("async function draw", "function draw")
  .replace(/await loadImage\("frames\/".*?\);/, "plates[Math.floor(u * 23)];");
if (!body.includes("plates[Math.floor") || body.includes("readFileSync")) throw Error("Review film adapter");
write("index.html", `<!doctype html>
<html><head><meta charset="utf-8">
<style>
@font-face {font-family:"Departure Mono";src:url("DepartureMono-Regular.woff2")}
body {margin:0;background:#090909}
canvas {display:block}
</style></head><body>
<div data-composition-id="chain" data-start="0" data-width="1920" data-height="1080" data-duration="48">
<canvas id="stage" class="clip" data-track-index="0" data-start="0" data-duration="48" width="1920" height="1080"></canvas>
</div>
<script src="gsap.min.js"></script>
<script>
const ready = (async () => {
  async function loadImage(path) {
    const image = new Image();
    image.src = path;
    await image.decode();
    return image;
  }
  await document.fonts.load('64px "Departure Mono"');
  const mark = await loadImage("K.svg");
  function logo(ctx,x,y,h) { ctx.drawImage(mark,x,y,h*1527/1536,h); }
  const plates = await Promise.all(Array.from({length:92},(_,i)=>loadImage("frames/"+i+".png")));
  ${body}
  let last = -1;
  const paint = t => {
    const frame = Math.max(0, Math.min(1151, Math.round(t * 24)));
    if (frame !== last) draw(frame / 24);
    last = frame;
  };
  const clock = {seconds:0};
  const tl = gsap.timeline({paused:true});
  tl.to(clock,{seconds:48,duration:48,ease:"none",onUpdate:()=>paint(clock.seconds)},0);
  paint(0);
  window.__timelines = window.__timelines || {};
  window.__timelines["chain"] = tl;
  return paint;
})();
window.addEventListener("hf-seek", event => {
  const paint = ready.then(render => render(event.detail.time));
  event.detail.waitUntil?.(paint);
});
</script></body></html>`);
