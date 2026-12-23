---
title: "SiteKit"
custom_url: sitekit
description: "A source-driven design system for accessible, semantic, token-based static websites and web interfaces."
featured_image: "/assets/images/ecosystem/sitekit-interface-system.webp"
section: "Tooling"
tags: [Tool, Design System]
order: 330
install_command: "kennel add sitekit"
github_url: "https://github.com/kujolang/site-kit"
launch_story: "Give people and agents a stable set of tokens, schemas, semantic templates, components, and page recipes to build from."
scope_note: "SiteKit provides tested source components and distribution assets, not accessibility certification for arbitrary downstream pages or a hosted component service."
keywords: "SiteKit, Kujo ecosystem, design system, accessible components, static websites"
seo_title: "SiteKit — Kujo Ecosystem"
version: "1.3.1"
latest_release_url: "https://github.com/kujolang/site-kit/releases/tag/v1.3.1"
release_status: "Version identifies the published release. The Kennel command selects the latest stable registry package; see scope_note for release boundaries."
last_updated: "2026-12-23"
---

[Current GitHub release v1.3.1](https://github.com/kujolang/site-kit/releases/tag/v1.3.1)

## What it does

SiteKit 1.2.0 generates a stable `dist/` distribution from design tokens, bundled themes, component schemas, semantic HTML templates, component CSS, layout recipes, and documented accessibility and responsive contracts. Consumers vendor the distribution and load `sitekit.css`; optional `sitekit.js` progressively enhances documented interactive hooks.

## New in 1.2.0

Four opt-in recipes provide documentation code panels with canonical-source copying, independent catalog filtering, responsive documentation workspaces, and token references with explicit theme values. Runnable examples ship in `dist/recipes/`. Code colors and native slider accents now follow semantic theme tokens. Existing component APIs remain compatible.

## Built for durable pages

The supported distribution includes light and dark themes, Departure Mono font assets, static HTML compositions, and progressive behaviors for dropdowns, popovers, drawers, dialogs, tooltips, and theme controls. Semantic HTML, native controls, content, layout, and CSS remain usable without JavaScript.

## Why it belongs in Kujo

SiteKit makes interface construction source-readable and agent-inspectable. Schemas, tokens, templates, examples, and generated assets create a shared contract between design intent, implementation, and browser verification. Kujolang.ai itself is built with SiteKit.

## Operating boundary

WCAG 2.2 AA is the design and automated-test baseline for supported source components and reference compositions. Consumers remain responsible for their content, application state, custom contrast, framework integration, assistive-technology testing, and complete downstream accessibility.

## Learn more

The repository contains the component index, themes, layouts, recipes, generation pipeline, browser-support matrix, accessibility boundary, deterministic release archive, and clean-consumer verification guidance.
