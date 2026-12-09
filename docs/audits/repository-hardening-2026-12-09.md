# Kujolang website hardening

Baseline was `main` at `1e1e60ed7effb846bde1f9243edffa2181d08693`. Verified code ends at `8d308f602bfa0aa5f121841eca655cf304290c36`. The public catalog and language documentation landing pages use Kujo SSG, browser JavaScript, and Sharp during the image build.

| ID | Priority | Area | Finding and change | Status |
| --- | --- | --- | --- | --- |
| SITE-01 | P2 | Browser request lifecycle | Reopening the dialog before the prompt loaded issued another fetch. A single pending-request flag now coalesces those requests and allows retry after failure. | Fixed |
| SITE-02 | P1 | Build portability | The responsive-image entry point compared an encoded module URL to an unencoded path. A checkout path with spaces silently skipped the command. The entry point now uses Node's path-to-file-URL conversion. | Fixed |

On the same two-open fixture, prompt requests dropped from two to one. The prompt file is 1,717 bytes on disk. This count does not estimate browser cache traffic or user-visible latency. The image regression creates one intended output from a run inside a path containing spaces. The standard site build generated 1,254 variants and verified its 585 rendered image references. Existing successful prompts, image sizes, rendering, public URLs, build flags, dependency versions and output schemas are preserved.

The reviewed paths were the prompt modal from the shared layout, the static prompt asset, the image generator and output validator, and their CI entry points. Both regressions run under existing `npm test`. No new model calls, credentials, or external dependencies are required.

| Command | Baseline | Final |
| --- | --- | --- |
| `npm test` after a clean dependency install | 36 passed, 1 conditional build-output check skipped | 39 passed, 1 conditional build-output check skipped |
| New prompt and image fixtures with existing implementation | Duplicate request and no CLI output reproduced | Passed |
| `kujo run ./build.kujo -- --site-url https://kujolang.ai`, `npm run images:responsive` | New regression covers the space-containing invocation | Passed |
| `bash scripts/verify-site-contract.sh output`, `bash scripts/validate-generated-output.sh output`, `node --check output/assets/js/site.js` | Existing published contracts | Passed |
| `git diff --check` | Clean checkout | Passed |
