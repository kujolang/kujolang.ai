# Pending Strata handoff

Target project: `Agent Notes`. Scope: `kujolang/kujolang.ai`, comparison audit, 2026-12-22. Strata health and deduplication search returned `STRATA_API_UNAVAILABLE` at 127.0.0.1:3939; nothing was saved or deduplicated.

Handoff candidate: The current comparison audit remains partial. Zerolang 0.14.4 describes a machine-code workflow, while the site's graph-editing results were run against 0.3.4. Current BAML 0.28.0 sync and async integer controls reject the invalid string that crashed 0.22.2; broader bridge and Bend independent-kernel reviews remain open. Main pushes deploy GitHub Pages, so prepare changes on a non-deploying branch until deployment is separately authorized. Evidence: this directory's README and receipts; base commit `1f1e1325abd43f26152e2af3e9dd61cb1810a651`.

When Strata is reachable, first search `kujolang.ai comparison 0.3.4 Zerolang audit deployment`, deduplicate, then save a concise handoff through `npm run strata -- --agent --json agent summary --file <handoff-file> --project "Agent Notes"`. Verify exact-ID and conceptual retrieval. Do not treat this pending file as a saved memory.
