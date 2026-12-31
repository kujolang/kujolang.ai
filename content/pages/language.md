---
template: guide-language
title: Learn the Kujo language
custom_url: language
description: "Install Kujo, check and run your first program, then explore language and AI runtime examples."
seo_title: "Get started with Kujo | Install and run"
social_image: /assets/images/social/language.jpg
---

<div class="guide-intro"><h2>Write your first program.</h2>
<p>Install the runtime, save a short script and run it. You can add packages and development tools when you need them.</p>
</div>
<div class="guide-overview"><article><span>01</span><h2>Install</h2>
<p>Choose the runtime-only package or the core toolset.</p>
</article>
<article><span>02</span><h2>Write</h2>
<p>Save a plain-text file with a .kujo extension.</p>
</article>
<article><span>03</span><h2>Run</h2>
<p>Check the source, then execute it locally.</p>
</article>
</div>
<nav class="guide-nav" aria-label="On this page"><a href="#step-1">Install the runtime <span aria-hidden="true">↗</span></a><a href="#step-2">Create hello.kujo <span aria-hidden="true">↗</span></a><a href="#step-3">Where to go next <span aria-hidden="true">↗</span></a><a href="#step-4">Troubleshooting <span aria-hidden="true">↗</span></a></nav>
<div class="guide-sections kujo-content"><section class="guide-section"><h2 id="step-1">Install the runtime</h2>
<p>Kujo is a programming language with a Rust-based runtime. Start with the runtime alone; independent ecosystem packages can come later.</p>
<p>The runtime-only npm package supports macOS x64/arm64, Linux x64/arm64 and Windows x64. Use a Node.js version supported by the <a href="https://github.com/kujolang/kujo/blob/v1.12.0/npm/runtime/package.json">npm package manifest</a>.</p>
<!--email_off--><pre><code class="language-sh">npm install --global @kujolang/kujo-runtime@1.12.0
kujo --version</code></pre><!--/email_off-->
<p><a href="https://github.com/kujolang/kujo/releases/tag/v1.12.0">Kujo 1.12.0</a> adds comprehensions for arrays and dictionaries. Run <code>kujo api</code> for offline builtin help or <code>kujo check --strict</code> for additional diagnostics.</p>
<p>Expected version: <code>kujo 1.12.0</code>. On Windows, use PowerShell or a terminal with Node.js on PATH. Native Windows archives and checksum instructions are in the <a href="https://docs.kujolang.ai/install/#npm-and-supported-platforms">official installation guide</a>.</p>
<p>For the runtime and core toolset on macOS/Linux:</p>
<pre><code class="language-sh">curl -fsSL https://kujolang.ai/install.sh | KUJO_RELEASE_VERSION=v1.12.0 bash
export PATH="$HOME/.local/bin:$PATH"
kujo --version</code></pre>
<p>This second option also installs separately versioned ecosystem tools. The runtime version does not pin those tool snapshots. Review the official installer and release-manifest options when reproducibility matters.</p>
</section>
<section class="guide-section"><h2 id="step-2">Create hello.kujo</h2>
<p>In VS Code, <a href="https://marketplace.visualstudio.com/items?itemName=kujolang.kujo-language-tools">Kujo Language Tools</a> highlights syntax and marks <code>.kujo</code> files with a K in Explorer and tabs. The <a href="https://docs.kujolang.ai/learn/editor-support/">editor setup guide</a> includes a VSIX for Cursor, Windsurf (now Devin Desktop) and VSCodium, plus a development extension for Zed.</p>
<p>Open a text editor and save this code as <code>hello.kujo</code>:</p>
<pre><code class="language-kujo">print("Hello, Kujo!")</code></pre>
<p>In the same directory:</p>
<pre><code class="language-sh">kujo check hello.kujo
kujo run hello.kujo</code></pre>
<p>The check validates source without executing it. The run prints:</p>
<pre><code class="language-text">Hello, Kujo!</code></pre>
</section>
<section class="guide-section"><h2 id="step-3">Where to go next</h2>
<ul>
<li><a href="/examples/">Browse verified examples</a>: functions, collections, async and AI replay.</li>
<li><a href="https://docs.kujolang.ai/learn/">Follow the language tutorial</a>.</li>
<li><a href="https://docs.kujolang.ai/learn/packages/">Learn packages with Kennel</a>.</li>
<li><a href="https://github.com/kujolang/kujo/tree/v1.12.0">Read the runtime source</a>.</li>
</ul>
</section>
<section class="guide-section"><h2 id="step-4">Troubleshooting</h2>
<p>If <code>kujo</code> is not found, reopen your terminal and check the installer’s PATH instructions. If your operating system or architecture is not listed above, consult the <a href="https://docs.kujolang.ai/install/#source-install">source-build instructions</a>. Use the <a href="https://github.com/kujolang/kujo/issues">issue tracker</a> with your runtime version, operating system and a minimal sample.</p>
</section>
</div>

<section class="guide-section"><h2>Add one tool at a time</h2><p>Follow <a href="https://docs.kujolang.ai/build/owned-agent-projects/">owned agent projects</a> for a first agent with offline fixtures. The <a href="/integrations/">integration and install matrix</a> distinguishes runtime-only npm installs, the core installer, Kennel packages, host plugins and separate Node applications. Pin each component independently.</p></section>
