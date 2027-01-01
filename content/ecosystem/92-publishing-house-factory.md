---
title: "Publishing House Factory"
custom_url: "publishing-house-factory"
description: "Trace a claim from a manuscript into an article, email, script and book. Compare corrected editions offline."
featured_image: "/assets/images/ecosystem/publishing-house-factory.webp"
social_image: "/assets/images/social/publishing-house-factory.jpg"
section: "Factories"
template: factory
order: 920
install_command: "git clone --branch v0.2.0 https://github.com/kujolang/publishing-house-factory.git\ncd publishing-house-factory"
github_url: "https://github.com/kujolang/publishing-house-factory"
launch_story: "For authors and editors who need to see where a fact came from and which drafts change when they correct it."
scope_note: "Work offline with your own copy after setup. Hosted campaigns require separate authorization. All editions stop for human review."
last_updated: "2027-01-01"
seo_title: "Publishing House Factory \u2014 Kujo Factories"
release_status: "Published v0.2.0"
version: "v0.2.0"
latest_release_url: "https://github.com/kujolang/publishing-house-factory/releases/tag/v0.2.0"
---

## What you give it

Bring a manuscript, supporting sources and a house style. Choose the pieces you need, from one article to a campaign or a multi-chapter book. You can also start with the original hosted brief.

## What happens

1. Plan the edition and check the source excerpts behind its claims.
2. Open a passage on the Factory Floor. Follow the same claim into a headline, an email subject, a short post or a radio cue.
3. Correct the source in a new edition. Compare changed passages alongside the ones that stayed the same.
4. Check which pieces still need primary, adaptation or language review. The operator pauses at `approval_required`.

## What you receive

The library example includes editable copy, HTML previews, ordered radio cues and a reflowable EPUB. Each edition keeps its source snapshots and file hashes. Export a full or redacted bundle for offline verification, or inspect the evidence with the read-only MCP tools.

## Factory Floor and demonstration

The video shows the original hosted campaign. Try the [library exercise](https://github.com/kujolang/publishing-house-factory/blob/c3c5916040df34079610cdc74b87a1a447ec7cd1/docs/EDITIONS.md) to see the new edition comparison without a model login.

FACTORY_MEDIA

## Accountability and verification

The fictional library recorded **24 people at one pilot**. The first transcription said 42. The [correction report](https://github.com/kujolang/publishing-house-factory/blob/c3c5916040df34079610cdc74b87a1a447ec7cd1/docs/qualification/correction.json) shows nine changed passages and eight unchanged ones. A post saying 24 people attend every event would still mislead readers. File hashes and excerpt matches cannot settle that question.

## Installation and first run

Use macOS or Linux with Git, Python 3.10 or newer and Node 26.12.1 or later in the 26.x series. After cloning the release, install the pinned tools online. The example then runs locally with Kujo 1.12.0.

```sh
npm ci
npm run setup
npm run doctor
python3 src/factory.py plan examples/library/brief.json
python3 src/factory.py run examples/library/brief.json
npm start
```

Open `http://127.0.0.1:4382` and select the run. Follow the [correction walkthrough](https://docs.kujolang.ai/showcases/publishing-house-factory/) to create and verify a second edition.

## Release status and limitations

[Publishing House Factory v0.2.0](https://github.com/kujolang/publishing-house-factory/releases/tag/v0.2.0) passed [47 tests and 18 local qualification checks](https://github.com/kujolang/publishing-house-factory/blob/c3c5916040df34079610cdc74b87a1a447ec7cd1/docs/QUALIFICATION.md). Hosted work sends material to the authorized provider and can incur charges. The CMS accepts the original v1 draft format only. The factory cannot approve or publish an edition.

## Related tools and factories

The [Publishing House Operator](/ecosystem/workflows/publishing-house-operator/) coordinates [StoryDesk](/ecosystem/storydesk/) commissions, [Dossier](/ecosystem/dossier/) evidence, [BluePencil](/ecosystem/bluepencil/) review, [GalleyPack](/ecosystem/galleypack/) packaging and [VersionSeal](/ecosystem/versionseal/) approval requests. [Product Launch Factory](/ecosystem/product-launch-factory/) coordinates the original campaign workflow.

## Get started

[Read the setup guide](https://github.com/kujolang/publishing-house-factory/blob/c3c5916040df34079610cdc74b87a1a447ec7cd1/docs/AGENT-SETUP.md), [inspect the source](https://github.com/kujolang/publishing-house-factory/tree/c3c5916040df34079610cdc74b87a1a447ec7cd1) or [compare all five factories](/ecosystem/factories/).
