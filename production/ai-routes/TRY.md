# Choose where your prompts go

Run `node run.mjs` from this directory with Node.js 20+ and Kujo 1.11.0
on PATH. No npm install, provider or API key required.

The harness binds an ephemeral port on 127.0.0.1, substitutes that port
in a temporary copy of demo.kujo and runs Kujo in trusted mode. It sets
KUJO_AI_ALLOWED_ENDPOINTS to the full local URL ending in /team/ for
that child only. The server supplies a fixed answer and a 307 redirect.

Look at attempts and received. The two allowed URLs each receive a POST.
The direct call to /other/chat and the redirect to that same path both
return endpoint_denied. No request reaches /other/chat.
The harness asserts these outcomes, closes the listener and removes
its temporary directory. Run the harness to supply the policy and port.
