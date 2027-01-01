---
title: "MCP"
custom_url: mcp
description: "A framework and scaffold for MCP servers with tools, resources, path guards, authentication, limits, safety tiers, and multi-root workspaces."
featured_image: "/assets/images/ecosystem/mcp-tool-connectors.webp"
section: "Primitives"
tags: [Primitive, Gateway]
order: 70
install_command: "kennel add mcp"
github_url: "https://github.com/kujolang/mcp"
launch_story: "A guarded gateway for exposing useful capabilities to agents through explicit contracts."
scope_note: "MCP 1.3.3 targets Kujo 1.7.0 and retains the first-class generator, standard MCP JSON-RPC methods, hardened generated servers, and the portable Ability host package. Controlled handoffs remain alpha; Dispatch owns replay. Review server authority, authentication and deployment boundaries. Historical host certificates retain their exact tested scope."
keywords: "MCP, Kujo ecosystem, Primitive, Gateway"
seo_title: "MCP — Kujo Ecosystem"
last_updated: "2026-12-23"
version: "1.3.4"
latest_release_url: "https://github.com/kujolang/mcp/releases/tag/v1.3.4"
release_status: "Version identifies the published release. The Kennel command selects the latest stable registry package; see scope_note for release boundaries."
---

[Current GitHub release v1.3.4](https://github.com/kujolang/mcp/releases/tag/v1.3.4)

## What it does

Kujo MCP is a released framework and scaffold for MCP servers with tools, resources, path guards, authentication, limits, safety tiers, and multi-root workspaces. It also includes the portable Ability host package for projecting reviewed Ability contracts into MCP tools.

## Try the public Kujo MCP server

[Kujo MCP server 0.3.0](https://github.com/kujolang/kujolang-mcp/releases/tag/v0.3.0) is a hosted, read-only preview. Connect an MCP client to `https://mcp.kujolang.ai/mcp` over Streamable HTTP. No account, API key or local server is required.

Ask your agent to help you run your first Kujo program. It can use `get_kujo_quickstart` with `{"recipe":"hello-world"}` to show the file, command and expected output. You run the example locally.

The server has nine tools, seven quickstarts, 14 resources and three prompts. Search versioned docs, browse every catalog page, choose a stack and check installation guidance. See the [public server guide](https://docs.kujolang.ai/tools/mcp/#public-catalog-and-application-gateways) for the full list.

## Why it belongs in Kujo

A guarded gateway for exposing useful capabilities to agents through explicit contracts.

## Operating boundary

Generated servers still require review of tool authority, data access, authentication, and deployment boundaries.

## Ability integration

MCP projects explicitly enabled Kujo Abilities into host-discoverable tools without becoming the semantic source of truth. Read effects are the default; write, delete, and external effects require explicit exposure policy. The executable gateway requires a server-resolved principal and delegates policy, approval, idempotency, handler execution, and receipts to the canonical Ability runtime.

The portable host package targets Codex, Cursor, VS Code, and generic STDIO MCP clients. Its packaged bridge and configuration have been validated in the repository. VS Code completed the native localhost callback and PKCE exchange, restored its refreshable session after restart, discovered both managed tools, and invoked `gateway_echo` through the editor tool API without storing a bearer token in editor configuration. This is a managed read-only smoke certificate, not mutating or enterprise certification.

The bridge connects to a local or HTTPS application gateway. The Kujo Ability Gateway runs the controlled-beta Cloudflare Workers topology at [ability.kujolang.ai](https://ability.kujolang.ai) with OAuth authorization, GitHub organization identity, tenant-scoped discovery, separate human approval, atomic idempotency, receipts, audit, quotas, and membership-driven revocation. The public `mcp.kujolang.ai` catalog stays read-only and separate from privileged execution.

## Release boundary

The portable host artifact is reproducible, includes executable npm launchers plus SBOM and provenance metadata, and has completed repository package, Codex install, VS Code configuration, generic bridge, and managed VS Code read-only checks. The npm package remains unavailable until registry authentication is supplied; refresh/revocation, tenant isolation, approval replay, mutation, recovery, marketplace, signing, and enterprise certification remain separate gates. No token should be copied into editor configuration.

[See the Ability contract and host architecture](/ecosystem/ability/).

## Learn more

The [MCP repository](https://github.com/kujolang/mcp) is the source of truth for setup, commands, examples, security notes, compatibility, and verification evidence. The Ability Gateway repository owns the managed control-plane implementation and deployment checklist.

The Ability Gateway repository is private; public source access is not available.

## Version 1.3.3

MCP 1.3.3 targets Kujo 1.7.0 and retains `kujo mcp make` as a first-class generator command, standard MCP JSON-RPC methods, bounded scans, fail-closed configuration, audit-safe metadata, and a portable `kujo-ability` host package for Codex, Copilot, Cursor, VS Code, and generic MCP clients. Opt-in local STDIO Ability handoffs retain one-use host admission and bounded evidence references. Lost completion remains uncertain until the effect owner verifies it; Dispatch alone decides replay.

Wave C beta remains opt-in in the bounded single-effect required/deny domain, with alpha retained. Wave D handoffs remain alpha under a trusted local host. No remote participant trust or exactly-once guarantee is claimed.

## October 14 release update

Windows canonical path comparisons admit valid in-root operations while preserving traversal, sibling-prefix and read-only guards. Kujo 1.7.0 remains the minimum. The independently packaged portable Ability bridge remains 1.3.1; certification applies only to its recorded hosts and sources.
