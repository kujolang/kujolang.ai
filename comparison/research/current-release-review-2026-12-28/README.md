# Current-release follow-up — 2026-12-28

This is a partial follow-up to the unpublished 2026-12-22 review, not a complete audit of every claim. The full audit remains open, including the separate Zero language at zero-lang.com, current BAML model-response parsing and other bridges, and Bend's independent-kernel verdicts. The previous report and claim ledger retain their original dates.

## Version check

GitHub release metadata retrieved at 2026-12-28 10:00 UTC identified Kujo 1.11.0 (2026-12-22), Bend 2.0.41 (2026-12-10), BAML stable language toolchain 0.28.0 (2026-12-08), and the separately labeled BAML nightly 0.28.1-nightly.20261220.a (published 2026-12-21). These versions and their older fixture boundaries are unchanged from the previous review. No new executions of those three projects were made in this follow-up.

The [zero-lang.com download page](https://zero-lang.com/download.html), retrieved at 10:02 UTC, identifies its separate developer preview as `0.2.0-dev` with identifier `60747cd8ea`. That is not a stable release. A canonical repository and stable version were not established in this follow-up; the preview was not executed.

[Vercel Zerolang 0.20.0](https://github.com/vercel-labs/zerolang/releases/tag/v0.20.0) was published 2026-12-28. Its [tagged README](https://github.com/vercel-labs/zerolang/blob/v0.20.0/README.md) describes an experimental machine-code toolchain and explicitly says it is not a programming language. It is distinct from zero-lang.com. The previous full graph-editing evidence remains specific to 0.3.4; it must not be generalized to 0.20.0.

## Retest and correction

The checksum-verified official macOS x86_64 0.20.0 binary ran in a restricted macOS sandbox with network disabled, reads under `/Users` denied, and temporary reads and writes limited to the task directory. `results.json` records commands, exit codes, output, platform and binary SHA-256. The new-project and verify commands exited 0; an unknown range was rejected with exit 1; the historical `init --json` command was rejected with exit 2. These controls do not establish general correctness or security.

The catalog's references to current Zerolang 0.14.4 were updated to 0.20.0 while retaining the 0.3.4 historical qualification. Its broad comparison and proof boundaries still require a separate current-release audit. The existing published site was not deployed or changed by this branch.

## Reproduction

Download `zero-darwin-x64` and `CHECKSUMS.txt` from the tagged release, compare the SHA-256, then run the retained `probe.py` and `isolate.sb` on macOS x86_64 in the named temporary directory. The prior review has the BAML, Bend and Kujo receipts and the 390-pixel layout results. Do not interpret these checks as comparative performance measurements.

This follow-up repeated a 390-pixel Chromium layout check on the eight local comparison routes: each returned 200 with no document-wide horizontal overflow; tables remained horizontally scrollable within their regions. `mobile-results.json` records the measurements. It is not a complete visual or accessibility audit. The unchanged Zerolang social card identifies its graph workflow as historical 0.3.4.

The untouched branch baseline and updated site were built with the checksum-verified Kujo 1.11.0 runtime. Generation and drift checks passed; Node tests passed 39 with one skipped. The updated build generated 1,254 responsive images, and the site contract, 343-document HTML validation, comparison checks (8 routes, 357 internal links), and social-card checks (337 cards) passed. The live direct-comparison URL returned HTTP 200; that access result does not establish indexing or that the unpublished changes are live.

Strata consolidation remains pending: the configured CLI could not start because its `tsx` dependency was unavailable. No Strata search, save or retrieval verification occurred. The earlier pending handoff remains in the December 22 evidence directory.
