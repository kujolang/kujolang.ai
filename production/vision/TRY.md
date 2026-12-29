# Show the change

With Kujo 1.11.0 and Node.js 20+ on PATH, run `node run.mjs` from the
extracted directory. Keep port 38682 on 127.0.0.1 free. No npm install,
external provider or key is required.

Compare before.png with after.png. These are Chrome captures of a demo
pull request screen at a viewport of 390 by 500 CSS pixels and 2x density.
The footer width changes from 520px to 100%. inputs.json contains the PNG
data URLs and browser measurements.

demo.kujo builds one user message and sends it to the local receiver.
run.mjs verifies the ordered block types and compares the received PNG
bytes with both files. The printed summary substitutes file names and
browser measurements for the data URLs. There is no model inference.
