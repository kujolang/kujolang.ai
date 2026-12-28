---
title: "Kujo Email"
custom_url: "email"
description: "Queue transactional email locally, repeat a request without duplicating a receipt, and inspect delivery state through the Kujo CLI, SDKs or MCP adapter."
featured_image: "/assets/images/ecosystem/email-sorting-tray.webp"
social_image: "/assets/images/social/email.jpg"
section: "Tooling"
tags: ["Tools","email","SMTP","MCP"]
order: 700
install_command: "git clone --depth 1 --branch v0.1.0 https://github.com/kujolang/email.git"
github_url: "https://github.com/kujolang/email"
launch_story: "What happens if checkout submits a receipt twice? Run the same request twice and inspect the local queue before connecting a mail server."
scope_note: "Developer preview for local evaluation. Public SMTP, Internet delivery and production capacity remain uncertified."
version: "0.1.0"
latest_release_url: "https://github.com/kujolang/email/releases/tag/v0.1.0"
release_status: "Download the v0.1.0 source preview from GitHub and run it with Kujo 1.11.0."
last_updated: "2026-12-28"
keywords: "Kujo Email, transactional email, SMTP, HTTPS, local mail queue, idempotency, suppression, MCP"
seo_title: "Kujo Email — Test transactional mail and retries locally"
seo_description: "Try Kujo Email 0.1.0 with a local receipt queue. Check idempotent retries, bounce suppression and MCP permissions without sending Internet mail."
---

## One order, one receipt

Kujo Email accepts transactional messages over the CLI, SMTP or HTTPS and stores them in a durable queue. Give each order a stable idempotency key. If your checkout loses the response, it can repeat the same request and recover the original message ID.

## Try the local preview

Install [Kujo 1.11.0](https://github.com/kujolang/kujo/releases/tag/v1.11.0), clone the tagged source with the command above and open the checkout.

```sh
cd email
export KUJO_EMAIL_STATE_DIR="$PWD/.email"
./bin/kujo-email init example.com
./bin/kujo-email-mcp --self-check
```

Follow the [receipt retry exercise](https://docs.kujolang.ai/tools/email/) to submit the same order twice. Check the message IDs and the queue count. Local mode leaves delivery disabled, so you can inspect the result without contacting a recipient.

## Connect an application or agent

Use the [Kujo, Python or TypeScript SDK](https://github.com/kujolang/email/blob/v0.1.0/docs/SDK.md) for application code. The [local MCP adapter](https://github.com/kujolang/email/blob/v0.1.0/docs/MCP.md) uses the same authenticated API. Grant an agent only the scopes its task needs. The public Kujo catalog can describe this release but cannot operate your queue.

## What the preview verifies

The [Linux verification run](https://github.com/kujolang/email/actions/runs/52376672121) passed all 142 Eval cases. These checks cover local behavior, including retries, bounce suppression and queue recovery. Read the [production readiness assessment](https://github.com/kujolang/email/blob/v0.1.0/docs/PRODUCTION_READINESS.md) before planning any public deployment.
