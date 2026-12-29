# Catch the cutoff

In the extracted directory run `node run.mjs` with Node.js 20+, Git
and Kujo 1.11.0 on PATH. Port 38684 on 127.0.0.1 must be free.
No npm packages or provider credentials are needed.

The harness serves three synthetic chat responses for one prompt.
The first ends after one of two requested files. The next two include
both files but differ in whether the provider supplied a finish reason.
Kujo returns that field or null. The demo script chooses REVIEW only
for stop and HOLD otherwise.

Each patch goes through git apply --check against temporary source
snippets. The harness never applies or executes any patch. A passing
Git check confirms applicability only. A normal stop cannot prove
completeness. Check scope, review the code and run tests separately.
