---
title: "SSG"
custom_url: ssg
description: "Deterministic static publishing for Markdown, templates, taxonomies, metadata, feeds, sitemaps, robots, llms.txt, and starter content."
featured_image: "/assets/images/ecosystem/ssg-static-sites.webp"
section: "Showcase"
tags: [Showcase, Publishing]
order: 430
install_command: "kennel add ssg"
github_url: "https://github.com/kujolang/ssg"
launch_story: "An agent-inspectable publishing pipeline where content and generated output remain visible."
scope_note: "SSG 1.3.1 adds collection schemas, taxonomy archives and full Markdown export. Minified builds require esbuild 0.28.2. Public read-only WebMCP remains enabled by default with ten local Ability workflows. The independently versioned Ability pack is 1.0.0; builds require approval and keyed idempotency. No hosted deployment service or deploy Ability is included."
keywords: "SSG, Kujo ecosystem, Showcase, Publishing"
seo_title: "SSG — Kujo Ecosystem"
version: "1.3.1"
latest_release_url: "https://github.com/kujolang/ssg/releases/tag/v1.3.1"
release_status: "Version identifies the published release. The Kennel command selects the latest stable registry package; see scope_note for release boundaries."
last_updated: "2027-01-01"
---

[Current GitHub release v1.3.1](https://github.com/kujolang/ssg/releases/tag/v1.3.1)

## What it does

Deterministic static publishing for Markdown, templates, taxonomies, metadata, feeds, sitemaps, robots, llms.txt, and starter content.

## Why it belongs in Kujo

An agent-inspectable publishing pipeline where content and generated output remain visible.

## Operating boundary

SSG is a generator and showcase, not a hosted deployment service or a guarantee of SEO and accessibility outcomes.

## Release 1.3.1

[SSG 1.3.1](https://github.com/kujolang/ssg/releases/tag/v1.3.1) reuses rendered posts during edits and shares work across parallel builds. Large sites can publish paginated taxonomy archives and export eligible Markdown for agents.

SSG 1.3.1 keeps the promotional film and soundtrack in the source repository and excludes them from the Kennel download.

Minification uses the esbuild parser instead of rewriting CSS and JavaScript whitespace with regular expressions. From the repository or packaged docs starter, run `npm ci --ignore-scripts` before a minified build. It installs pinned esbuild 0.28.2; sites with `minify: false` need no minifier. For standalone sites, use the [documented installation path](https://github.com/kujolang/ssg/blob/v1.3.1/README.md#minifier-dependency).

Remote images reject private destinations by default. Trusted local mirroring requires both `--download-remote-images` and `--allow-private-remote-images`. These controls do not make untrusted content an authorized deployment request.

### Public browser tools

WebMCP is enabled by default. It emits `.well-known/kujo-site-index.json` and a same-origin browser adapter with four read-only tools: `get_site_info`, `search_site`, `list_content`, and `get_content`. Unsupported browsers retain the normal site. Set `webmcp: false` or pass `--no-webmcp` to opt out.

Drafts never enter the public agent index, even with `--drafts`. `search_exclude` hides a public record from search, not exact retrieval; it is not an access-control setting.

### Ability integration

SSG ships ten executable local Ability workflows for inspection, source validation, full and sharded builds (including approved draft previews), output validation and inspection, comparison, deployment readiness, and deterministic artifact export. The independent pack version is 1.0.0 with a commit-pinned Ability 1.0.1 dependency.

Writes require explicit approval and keyed idempotency. MCP and agent hosts bind the pack inside a trusted local process or authenticated application gateway. Generated static pages receive no execution authority. Publication requires a separate provider-owned deployment pack; SSG includes no publish or deploy Ability.

[See how Ability separates portable operation meaning from execution authority](/ecosystem/ability/).

## Learn more

The repository is the source of truth for current setup, commands, examples, security notes, compatibility, and verification evidence.

## Bring an existing WordPress site

[Website Cloner](/ecosystem/website-cloner/) captures a public WordPress site and exports an editable Kujo SSG project. It runs locally without AI by default; review the generated pages and reports before publishing.
