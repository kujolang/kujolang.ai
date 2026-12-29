# AI key redaction

In this extracted directory, run `node run.mjs` with Node.js 20+ and
Kujo 1.11.0 on PATH. Leave port 38683 on 127.0.0.1 free. The test uses
a synthetic marker only. No npm install, API key or provider required.

The harness runs demo.kujo in a temporary directory. It checks that the
local server received the expected dummy value, then returns a synthetic
503 containing it. The script serializes its nested config and returns the
structured error. The harness reads the resulting cassette and checks all
three outputs for the marker before removing the temporary directory.

Look for *** in the config and [redacted] in both response excerpts.
The status and provider code remain available. These checks cover the
configured test value only. Inspect recordings for other private content.
