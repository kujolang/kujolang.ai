# Retry what failed

Run `node run.mjs` with Node.js 20+ and Kujo 1.11.0 on PATH.
Port 38681 on 127.0.0.1 must be free. No npm install or provider key required.

The local test server returns a numbered response for each sample code
change. It responds to the first attempt at job 100 with HTTP 429 and
Retry-After set to two seconds. Kujo exposes the error kind and delay
in milliseconds. The script waits, retries just that job and counts
successful replies. It allows one retry per job with a maximum accepted
delay of five seconds. The harness checks both the elapsed time and
the full sequence of requests. No real model reviews the changes.
