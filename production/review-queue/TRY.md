# Skip duplicate reviews

Run `node run.mjs` with Node.js 20+ and Kujo 1.11.0 on PATH.
Port 38677 on 127.0.0.1 must be free. No npm packages or provider key needed.

The harness starts a loopback server, runs demo.kujo and checks the log.
The local fixture returns numbered messages without reviewing code.
The first 100 jobs cycle through ten sample diffs. Each job has a unique
X-Request-Id, which Kujo omits from the request fingerprint. The script
caches each successful reply in memory. Compare jobs 1, 11 and 91, then
look at job 101. Editing one line produces a new key and another POST.

The demo is sequential and scoped to one trusted project. It does not
coordinate concurrent workers. Keep caches scoped by authorization and
project because the hash excludes credentials. Include all relevant
review context in the request and decide when prior replies expire.
