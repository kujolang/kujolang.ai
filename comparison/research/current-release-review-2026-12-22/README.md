# Current-release review — 2026-12-22

Status: **partial; full comparison audit remains open.** This review identifies a major Zerolang version change, updates bounded release references, and runs selected controls. It does not replace the complete historical ledger in `../fact-review-2026-10-19/claim-ledger.csv` or assert that all claims were re-reviewed.

## Release matrix

Official GitHub releases were retrieved on 2026-12-22 between 13:55 and 14:04 UTC. The tested platform was macOS 26.6.2 x86_64. Each binary archive or executable matched the official release SHA-256; `probe-results.json` records executable hashes, commands, output, exits, and isolation. The documentation reviewed for Zerolang is the release-tagged README. The other entries are release metadata and the specific executable fixtures, not a full documentation review.

Tag refs retrieved at 14:08 UTC resolve to Kujo `82c79a67849d8b8c1ddf6998df3a64dea2c7aadc` (annotated tag `503e1af350bbc24ff6fd7a8aadc736ed01535feb`), Bend `4196f030447ad669a56a6fefa061203d8d0c1d5b`, BAML `ff2680ca3047f25e00bd60898a7d540b96fbc77a`, and Zerolang `979e9f0a5fe7244321a7c63e54587a0cfa964556`. These are tag identities, not a claim that all source at those commits was reviewed. Documentation versions other than the Zerolang 0.14.4 README were not established. The zero-lang.com homepage identified itself as a preview when retrieved at 14:08 UTC.

| Project | Current stable and source | Preview | Executed |
| --- | --- | --- | --- |
| [Kujo](https://github.com/kujolang/kujo/releases/tag/v1.11.0) | 1.11.0, 2026-12-22 | Not established | Producer on 1.11.0; complete pinned checker exercise on 1.8.2 |
| [Bend](https://github.com/bendlang/bend/releases/tag/v2.0.41) | 2.0.41, 2026-12-10 | Not established | Five `--check-only` fixtures; no independent kernel verdict |
| [BAML](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0) | 0.28.0, 2026-12-08 | [0.28.1-nightly.20261220.a](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.1-nightly.20261220.a), published December 21; not executed | Valid and invalid source checks and bounded Python bridge controls |
| [Vercel Zerolang](https://github.com/vercel-labs/zerolang/releases/tag/v0.14.4) | 0.14.4, 2026-12-22; experimental project | Not established | CLI version, new project, verify, unknown-range rejection, and old init rejection |
| [Zero at zero-lang.com](https://zero-lang.com/) | Numbered stable release not established | Developer preview | Not executed; unrelated to Vercel Zerolang |

Additional GitHub latest-release metadata retrieved 2026-12-22 at about 14:15 UTC: [Rust 1.100.1](https://github.com/rust-lang/rust/releases/tag/1.100.1) (2026-11-27), [TypeScript 7.1.2](https://github.com/microsoft/TypeScript/releases/tag/v7.1.2) (2026-12-17), [Spec 1.0.2](https://github.com/kujolang/spec/releases/tag/v1.0.2) (2026-10-21), [Eval 2.0.0](https://github.com/kujolang/eval/releases/tag/v2.0.0) (2026-12-14), [Fence 1.1.0](https://github.com/kujolang/fence/releases/tag/v1.1.0) (2026-10-14), [RunLedger 1.2.1](https://github.com/kujolang/runledger/releases/tag/v1.2.1) (2026-10-21), [ShipCheck 1.0.2](https://github.com/kujolang/shipcheck/releases/tag/v1.0.2) (2026-10-21), [Dispatch 1.4.1](https://github.com/kujolang/dispatch/releases/tag/v1.4.1) (2026-10-22), [Agents SDK 1.1.3](https://github.com/kujolang/agents-sdk/releases/tag/v1.1.3) (2026-10-13), [Watchdog 2.0.0](https://github.com/kujolang/watchdog/releases/tag/v2.0.0) (2026-12-13), and [Workcell 1.3.0](https://github.com/kujolang/workcell/releases/tag/v1.3.0) (2026-10-22). These are release metadata only; preview channels, associated source commits, documentation versions and installed versions were not checked here. The earlier ecosystem tests do not automatically apply to these versions.

## Claims and corrections

| Priority | Exact prior claim and location | Verdict | Evidence and correction |
| --- | --- | --- | --- |
| P1 | “Vercel Zerolang makes the program graph the normal compiler input” — direct-page summary | Outdated for current release; historical 0.3.4 evidence remains valid | [0.14.4 README](https://github.com/vercel-labs/zerolang/blob/v0.14.4/README.md) describes authoring machine-code bytes. Its official binary rejects the prior `init --json` command. The summary and hub now label graph results as historical. |
| P1 | “Graph-native programming for agent queries and checked semantic edits” — direct-page primary-purpose cell | Partly supported only for 0.3.4 | Retain the historical observation and label the current machine-code workflow; independently verify current features before making broader claims. |
| P1 | The requested comparison names Zero at zero-lang.com, but the existing page compares Vercel Zerolang | Not applicable as an identity equivalence | The projects are distinct. The page now says so, but this partial review does not add the requested separate systems-language comparison. Review the official zero-lang.com documentation and establish its identity and version before proposing that comparison. |
| P2 | Stable release labels Kujo 1.10.0, Bend 2.0.40, BAML 0.26.0 | Outdated | Release links above establish 1.11.0, 2.0.41 and 0.28.0. Older executed results remain explicitly versioned. |
| P1 | The 0.22.2 Python bridge returned an invalid identity value and crashed on invalid integer arithmetic | Outdated if applied to 0.28.0; verified for the recorded old version | On 0.28.0, synchronous and asynchronous calls returned 42 for valid inputs and raised TypeError for the tested invalid strings. [GitHub issue #5332](https://github.com/BoundaryML/baml/issues/5332) is closed. The page now gives both results and the scope of the retest. |

## Reproduction and boundaries

The public exercise accepted integer 42 and rejected 41, a string, a boolean, a float, missing data and malformed JSON. Its runner itself remains pinned to 1.8.2; running the producer separately on 1.11.0 returned the expected JSON. This does not certify the complete exercise on 1.11.0.

Bend accepted the valid proof and explicit-copy fixtures and rejected an invalid proof, unfinished law and affine reuse under `--check-only`. The command explicitly says to use `--verdict` for mathematical validity; no kernel verdict was executed. BAML 0.28.0 accepted valid source and rejected a type mismatch. Its Python bridge 0.28.0 rejected invalid strings to integer identity and addition as TypeError in both sync and async controls; valid values returned 42. Zerolang's starter project and its `verify` command succeeded, and an unknown range was rejected. These finite checks do not establish general correctness, sandbox security, performance, or current graph behavior. The macOS sandbox denied network and reads under `/Users`, limited `/private/tmp` reads and all writes to the task directory, and used a clean environment. The failed attempts to run the older full competitor harnesses (missing Node in the restricted path and changed Zerolang CLI) do not count as passes.

The BAML retest used Python 3.10.5, `baml-bridge==0.28.0`, Pydantic 2.14.1, pydantic-core 2.50.1 and protobuf 7.37.1. The source fixture SHA-256 is `d4e454cea7c3f46bb292dfdcb077972a93498734df16c12c5d2c3c988840981c`; the generator manifest SHA-256 is `ac5d4c5403caff671e0e1bcc4c92be8d300531b5d61d41c9bc6060ec45a2928a`. `baml-028-sync-results.json` and `baml-028-awaited-results.json` preserve isolated child-process outcomes; `baml-028-results.json` preserves the first, invalid attempt, which failed to await new async bindings and must not be treated as runtime evidence. The adapted runner awaits the current async functions. Old `echo_async` and parser expressions no longer match this binding API and are not successful tests; current model-response parsing remains untested.

The generated `baml_sdk/__init__.py` SHA-256 was `3105724506a40de6fbb93795d4675a83e76741ae34960db6abff952642240b47`; the installed native bridge SHA-256 was `d25731c653643a9073fc7bd7e6d6c8adab62e120cfd3fd65b2b045d1e25c244a`. Other installed dependencies were annotated-types 0.8.0, typing-extensions 4.16.0 and typing-inspection 0.4.5. The retained probe scripts and the earlier fixture files are sufficient to repeat the selected calls after recreating that environment and generating the client.

## Per-page scope and open work

| Page | Status and next evidence |
| --- | --- |
| Hub | Historical Zerolang matrix cells need a complete current-release reassessment. |
| Kujo vs Bend | Older extended kernel/JS tests remain 2.0.37; rerun them and independent kernel controls on 2.0.41. |
| Kujo vs BAML | Rerun model-response parsing and additional bridges/platforms with the 0.28.0 API; current sync/async integer controls no longer reproduce the old crash. |
| Kujo vs Zero | Historical 0.3.4 study now has a current-version warning. Rewrite the detailed comparison only after a complete 0.14.4 review, including its actual checks and limitations. |
| AI-native languages | Updated historical Zerolang description; remaining cells require current-source review. |
| Languages for AI agents | Existing claims require a current-source review. |
| AI code verification tools | Reassess all current tools and formal-check boundaries. |
| Verify agent workflows | Rerun current ecosystem components and review the 1.8.2 exercise's version gate. |

## Local verification

Catalog generation and drift checks passed; Node tests passed 39 with one skipped. A full build used the checksum-verified CI-pinned Kujo 1.11.0 binary. Responsive generation produced 1,254 variants; the final rebuild restored those unchanged variants and the image verifier passed for 585 rendered images. The site contract, 343-document HTML validator, comparison verifier (8 routes and 357 internal links), and social verifier (337 cards) passed. The generated page and Markdown checks establish local parity, not production deployment or indexing. Earlier verification attempts failed because source projections or the social card were changed after their output was built; the final checks ran after rebuilding.

Update the claim ledger claim by claim with source and execution provenance; do not move page-wide review dates for this partial work. The Howl Zerolang card was regenerated and visually inspected with a tagline that explicitly names 0.3.4. A 390-pixel Playwright viewport returned 200 and no document-wide horizontal overflow on all eight pages; tables overflow within their scroll regions. The sampled heading text was still animating, so this is not a complete visual or accessibility review. See `mobile-results.json`. Check release feeds and pinned documentation after releases, then rerun positive and negative controls and all generation, build, metadata, schema and link checks. No search visibility or indexing data was obtained.
