# Pending Strata handoff

Target: `Agent Notes`; scope: `kujolang/kujolang.ai` comparison audit, 2026-12-28. The supported Strata CLI health command failed because `tsx` was not installed. No search, deduplication, write or retrieval check was performed.

Candidate handoff: The unpublished `audit/comparison-20261222` branch contains the December 22 comparison corrections and the December 28 follow-up. The latter checked the 0.20.0 Zerolang release and selected isolated CLI controls; the original 0.3.4 graph review is historical. The full comparison audit remains open, including the independent zero-lang.com language and the unresolved checks recorded in this directory's README. Main pushes deploy Pages, so keep this work on a non-deploying branch unless deployment is authorized.

When Strata is available, search for `kujolang.ai Zerolang comparison 0.20.0`, deduplicate, save a concise handoff with `npm run strata -- --agent --json agent summary --file <handoff-file> --project "Agent Notes"`, and verify by exact ID and concept. This file is not a saved memory.
