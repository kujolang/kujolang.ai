#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
output_dir="${1:-${repo_root}/output}"
failures=0

fail() {
	printf 'FAIL: %s\n' "$1" >&2
	failures=$((failures + 1))
}

require_file() {
	[[ -f "$1" ]] || fail "missing file: $1"
}

require_text() {
	local file="$1"
	local text="$2"
	grep -Fq -- "$text" "$file" || fail "missing text in ${file}: ${text}"
}

reject_text() {
	local file="$1"
	local text="$2"
	if grep -Fq -- "$text" "$file"; then
		fail "unexpected text in ${file}: ${text}"
	fi
}

require_social_meta() {
	local html_file="$1"
	local card_id="$2"
	if [[ ! -f "$html_file" ]]; then
		fail "missing social metadata page: $html_file"
		return
	fi
	local expected="https://kujolang.ai/assets/images/social/${card_id}.jpg"
	if [[ "$card_id" == "home" ]]; then
		local version
		if ! version=$(node -e 'const fs=require("node:fs"),crypto=require("node:crypto");process.stdout.write(crypto.createHash("sha256").update(fs.readFileSync(process.argv[1])).digest("hex").slice(0,12))' "${output_dir}/assets/images/social/home.jpg"); then
			fail 'cannot determine homepage social card version'
			return
		fi
		expected="https://kujolang.ai/assets/images/social/home-${version}.jpg"
	fi
	local og_image
	local twitter_image
	og_image=$(sed -n 's/.*<meta property="og:image" content="\([^"]*\)">.*/\1/p' "$html_file")
	twitter_image=$(sed -n 's/.*<meta name="twitter:image" content="\([^"]*\)">.*/\1/p' "$html_file")
	[[ "$og_image" == "$expected" ]] || fail "unexpected og:image in ${html_file}: ${og_image}"
	[[ "$twitter_image" == "$expected" ]] || fail "unexpected twitter:image in ${html_file}: ${twitter_image}"
	require_text "$html_file" '<meta property="og:image:type" content="image/jpeg">'
	require_text "$html_file" '<meta property="og:image:width" content="1200">'
	require_text "$html_file" '<meta property="og:image:height" content="630">'
	require_text "$html_file" '<meta property="og:image:alt" content="'
	require_text "$html_file" '<meta name="twitter:site" content="@kujolang">'
	require_text "$html_file" '<meta name="twitter:image:alt" content="'
}

require_file "${output_dir}/index.html"
require_file "${output_dir}/install.sh"
require_file "${output_dir}/ecosystem/index.html"
require_file "${output_dir}/ethos/index.html"
require_file "${output_dir}/contact/index.html"
require_file "${output_dir}/writing/index.html"
require_file "${output_dir}/assets/js/vendor/scramble-decode.js"
require_file "${output_dir}/assets/prompts/kujo-agent-onboarding.txt"
require_file "${output_dir}/assets/videos/kujo-intro.mp4"
require_file "${output_dir}/assets/videos/kujo-intro.vtt"
require_file "${output_dir}/favicon.ico"
require_file "${output_dir}/favicon.svg"
require_file "${output_dir}/favicon-16x16.png"
require_file "${output_dir}/favicon-32x32.png"
require_file "${output_dir}/favicon-48x48.png"
require_file "${output_dir}/apple-touch-icon.png"
require_file "${output_dir}/android-chrome-192x192.png"
require_file "${output_dir}/android-chrome-512x512.png"
require_file "${output_dir}/maskable-icon-512x512.png"
require_file "${output_dir}/mstile-150x150.png"
require_file "${output_dir}/safari-pinned-tab.svg"
require_file "${output_dir}/site.webmanifest"
require_file "${output_dir}/browserconfig.xml"
require_file "${repo_root}/CNAME"
require_file "${repo_root}/.github/workflows/pages.yml"

node "${repo_root}/scripts/verify-responsive-images.mjs" "${output_dir}" || fail 'responsive image contract failed'

require_text "${output_dir}/install.sh" 'readonly DEFAULT_RELEASE_VERSION="${KUJO_RELEASE_VERSION:-v1.11.0}"'
require_text "${output_dir}/install.sh" '--group <name>         Add one profile: agent, ai, quality, showcases, or operating'
require_text "${output_dir}/install.sh" 'agent      eval runledger kujo-skills kujo-agents kujo-workflows ai-sdk agents-sdk dispatch watchdog mcp rag relay workcell'
require_text "${output_dir}/install.sh" '--release-manifest <path-or-url>'
bash "${output_dir}/install.sh" --list | grep -F 'agent      Focused owned-agent environment' >/dev/null \
	|| fail 'published installer does not expose the focused agent profile'

require_text "${repo_root}/CNAME" 'kujolang.ai'
require_text "${repo_root}/.github/workflows/pages.yml" 'uses: actions/deploy-pages@v4'
require_text "${repo_root}/.github/workflows/pages.yml" 'kujo run ./build.kujo -- --site-url https://kujolang.ai'

unexpected_html=$(find "${output_dir}" -type f -name '*.html' ! -name 'index.html' ! -name '404.html' ! -path "${output_dir}/assets/sitekit/recipes/*" -print -quit)
if [[ -n "$unexpected_html" ]]; then
	fail 'flat HTML aliases should be disabled so GitHub Pages canonicalizes trailing slashes'
fi

require_text "${output_dir}/index.html" 'Trust at the speed of AI'
require_text "${output_dir}/index.html" '<title>Kujo — Language and Toolchain for AI-Native Software | Kujolang.ai</title>'
require_text "${output_dir}/index.html" '"name":"Kujo","alternateName":["Kujolang.ai","Kujolang"]'
require_text "${output_dir}/index.html" '<meta name="author" content="Kujo Team">'
require_text "${output_dir}/index.html" 'Kujo is a programming language and developer toolchain for AI-native software. Build scripts and agents, define checks, and inspect the evidence behind a change.'
require_text "${output_dir}/index.html" 'data-hero-video-open aria-haspopup="dialog"'
require_text "${output_dir}/index.html" '<span>View video</span>'
require_text "${output_dir}/index.html" 'data-hero-video-modal hidden'
require_text "${output_dir}/index.html" '<source src="/assets/videos/kujo-intro.mp4" type="video/mp4">'
require_text "${output_dir}/index.html" 'controls playsinline preload="none" data-poster="/assets/images/home-agent-workflow.webp"'
reject_text "${output_dir}/index.html" '<button class="sk-button" data-variant="secondary" type="button" data-quick-install-open>Quick Install</button>'
reject_text "${output_dir}/index.html" 'Read the docs'
reject_text "${output_dir}/index.html" '&rarr;'
require_text "${output_dir}/index.html" 'assets/images/home-agent-workflow.webp'
require_text "${output_dir}/index.html" 'width="1672" height="941" fetchpriority="high"'
reject_text "${output_dir}/index.html" 'data-hero-dither'
require_text "${output_dir}/index.html" 'data-quick-install-modal hidden'
require_text "${output_dir}/index.html" 'data-agent-prompt-modal hidden'
require_text "${output_dir}/index.html" 'data-agent-prompt-open'
require_text "${output_dir}/index.html" 'data-agent-prompt-text'
require_text "${output_dir}/index.html" 'data-copy-agent-prompt'
require_text "${output_dir}/index.html" 'curl -fsSL https://kujolang.ai/install.sh | bash'
require_text "${output_dir}/index.html" 'curl -fsSL https://kujolang.ai/install.sh | bash -s -- --group agent'
require_text "${output_dir}/index.html" 'Install Kujo and the local-first ecosystem, or choose the focused Agent Development Platform.'
require_text "${output_dir}/index.html" 'data-copy-label="Copy agent install command"'
reject_text "${output_dir}/index.html" 'class="home-agent-platform"'
require_text "${output_dir}/index.html" 'data-copy-status data-scramble-skip'
require_text "${output_dir}/providers/index.html" 'src="/assets/images/providers-routing-switchboard.webp"'
require_text "${output_dir}/providers/index.html" 'width="1916" height="821"'
require_text "${output_dir}/assets/css/style.css" '.provider-modal__dialog::-webkit-scrollbar'
require_text "${output_dir}/assets/css/style.css" 'scrollbar-color: var(--sk-code-border) var(--sk-code-surface)'
reject_text "${output_dir}/assets/css/style.css" 'box-shadow: .4rem .4rem 0 var(--sk-text-primary)'
require_text "${output_dir}/assets/js/site.js" "button.closest('.install-copy-field')"
require_text "${output_dir}/index.html" 'assets/images/kujo-logomark.svg'
require_text "${output_dir}/index.html" 'assets/js/vendor/scramble-decode.js'
require_text "${output_dir}/index.html" 'assets/css/style.min.css?v='
require_text "${output_dir}/index.html" 'assets/js/site.js?v='
require_text "${output_dir}/index.html" '<link rel="icon" href="favicon.ico" sizes="16x16 32x32 48x48">'
require_text "${output_dir}/index.html" '<link rel="icon" type="image/svg+xml" sizes="any" href="favicon.svg?v=kujo-k-1">'
require_text "${output_dir}/index.html" '<link rel="icon" type="image/png" sizes="48x48" href="favicon-48x48.png">'
require_text "${output_dir}/index.html" '<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">'
require_text "${output_dir}/index.html" '<link rel="mask-icon" href="safari-pinned-tab.svg" color="#000000">'
require_text "${output_dir}/index.html" '<link rel="manifest" href="site.webmanifest">'
require_text "${output_dir}/index.html" '<meta name="apple-mobile-web-app-title" content="Kujo">'
require_text "${output_dir}/index.html" '<meta name="mobile-web-app-capable" content="yes">'
require_text "${output_dir}/index.html" '<meta name="msapplication-TileImage" content="mstile-150x150.png">'
require_text "${output_dir}/ecosystem/shipcheck/index.html" 'href="../../favicon.svg?v=kujo-k-1"'
require_text "${output_dir}/ecosystem/shipcheck/index.html" 'href="../../site.webmanifest"'
# Language-first navigation replaces the former ecosystem dropdown.
for label in Language Examples Ecosystem Docs Writing GitHub; do
 require_text "${output_dir}/index.html" ">${label}</a>"
done
require_text "${output_dir}/index.html" 'href="/language/"'
require_text "${output_dir}/index.html" 'href="/examples/"'
require_text "${output_dir}/index.html" 'aria-label="Menu, open navigation"'
require_text "${output_dir}/index.html" '<nav aria-label="Footer"><a href="compare/">Compare</a><a href="ecosystem/">Ecosystem</a>'
reject_text "${output_dir}/index.html" '<nav aria-label="Footer"><a href="index.html">Home</a>'
reject_text "${output_dir}/index.html" 'Programming language for AI-native software'
reject_text "${output_dir}/index.html" 'data-dither-canvas'

require_text "${output_dir}/ethos/index.html" 'ethos-human-agent-trust'
require_text "${output_dir}/contact/index.html" 'contact-conversation'
require_text "${output_dir}/writing/index.html" 'writing-technical-documents.webp'
require_text "${output_dir}/writing/index.html" 'Content coming soon.'
require_text "${output_dir}/writing/index.html" 'Launch notes, ecosystem deep dives, tutorials, and field reports are on the way. Follow on <a href="https://x.com/kujolang">X</a> for updates'
reject_text "${output_dir}/writing/index.html" 'From the Kujo ecosystem.'
reject_text "${output_dir}/writing/index.html" 'Welcome to Kujo'
reject_text "${output_dir}/writing/index.html" 'Local-first agent workflows'
reject_text "${output_dir}/writing/index.html" 'Mapping the Kujo ecosystem'
require_text "${output_dir}/ecosystem/index.html" 'ecosystem-distributed-tools.webp'
require_text "${output_dir}/ecosystem/index.html" '<meta name="description" content="Explore the Kujo ecosystem of language primitives, local-first tools, and inspectable AI-native application showcases.">'
require_text "${output_dir}/ecosystem/index.html" '"@type":"CollectionPage"'
require_text "${output_dir}/ecosystem/index.html" '<h2 id="primitives-title"><a class="ecosystem-section-title-link" href="/ecosystem/primitives/">Primitives</a></h2>'
require_text "${output_dir}/ecosystem/index.html" '<h2 id="tooling-title"><a class="ecosystem-section-title-link" href="/ecosystem/tooling/">Tooling</a></h2>'
require_text "${output_dir}/ecosystem/index.html" '<h2 id="showcase-title"><a class="ecosystem-section-title-link" href="/ecosystem/showcase/">Showcase</a></h2>'
require_text "${output_dir}/ecosystem/index.html" '<h2 id="skills-title"><a class="ecosystem-section-title-link" href="/ecosystem/skills/">Skills</a></h2>'
require_text "${output_dir}/ecosystem/index.html" '<h2 id="workflows-title"><a class="ecosystem-section-title-link" href="/ecosystem/workflows/">Workflows</a></h2>'
require_text "${output_dir}/ecosystem/index.html" '<h2 id="agents-title"><a class="ecosystem-section-title-link" href="https://agents.kujolang.ai"'
require_text "${output_dir}/ecosystem/index.html" 'aria-label="Primitive projects"'
require_text "${output_dir}/ecosystem/index.html" 'aria-label="Application showcases"'
require_text "${output_dir}/ecosystem/index.html" 'data-carousel-previous aria-label="Previous primitive projects">&lt;</button>'
require_text "${output_dir}/ecosystem/index.html" 'data-carousel-next aria-label="Next primitive projects">&gt;</button>'
reject_text "${output_dir}/ecosystem/index.html" '>All primitives</a>'
reject_text "${output_dir}/ecosystem/index.html" '>All tooling</a>'
reject_text "${output_dir}/ecosystem/index.html" '>All skills</a>'
reject_text "${output_dir}/ecosystem/index.html" '>All workflows</a>'
reject_text "${output_dir}/ecosystem/index.html" '>All showcases</a>'
require_text "${output_dir}/ecosystem/workcell/index.html" 'href="https://github.com/kujolang/workcell"'
require_text "${output_dir}/ecosystem/redact/index.html" 'href="https://github.com/kujolang/redact"'
require_text "${output_dir}/ecosystem/sitekit/index.html" 'href="https://github.com/kujolang/site-kit"'
require_text "${output_dir}/ecosystem/tribunal/index.html" 'href="https://github.com/kujolang/tribunal"'
require_text "${output_dir}/ecosystem/tribunal/index.html" 'width="1916" height="821"'
require_text "${output_dir}/ecosystem/relay/index.html" 'href="https://github.com/kujolang/relay"'
require_text "${output_dir}/ecosystem/relay/index.html" 'width="1916" height="821"'
require_text "${output_dir}/ecosystem/relay/index.html" '<link rel="canonical" href="https://kujolang.ai/ecosystem/relay/">'
require_text "${output_dir}/ecosystem/relay/index.html" '"@type":"SoftwareSourceCode"'
require_text "${output_dir}/ecosystem/relay/index.html" '"codeRepository":"https://github.com/kujolang/relay"'
require_text "${output_dir}/ecosystem/contentgraph/index.html" 'href="https://github.com/kujolang/contentgraph"'
require_text "${output_dir}/ecosystem/contentgraph/index.html" 'width="1916" height="821"'
require_text "${output_dir}/ecosystem/searchbridge/index.html" 'href="https://github.com/kujolang/searchbridge"'
require_text "${output_dir}/ecosystem/searchbridge/index.html" 'width="1916" height="821"'
require_text "${output_dir}/ecosystem/siteprobe/index.html" 'href="https://github.com/kujolang/siteprobe"'
require_text "${output_dir}/ecosystem/siteprobe/index.html" 'width="1916" height="821"'
require_text "${output_dir}/ecosystem/cms/index.html" 'Kujo CMS 1.2.1'
require_text "${output_dir}/ecosystem/presentations/index.html" 'Kujo Presentations turns structured deck source into a browser-native static site.'
require_text "${output_dir}/ecosystem/presentations/index.html" 'https://presentations.kujolang.ai/'
require_text "${output_dir}/ecosystem/presentations/index.html" '102 new decks'
require_text "${output_dir}/ecosystem/presentations/index.html" '106 decks'
require_text "${output_dir}/ecosystem/presentations/index.html" 'SiteKit 1.3.0'
require_text "${output_dir}/ecosystem/presentations/index.html" 'https://github.com/kujolang/presentations/releases/download/v0.4.1/Presentations-0.4.1-source.zip'
require_text "${output_dir}/ecosystem/presentations/index.html" 'https://github.com/kujolang/presentations/releases/download/v0.4.0/Kujo-Presentations-102.mp4'
require_text "${output_dir}/ecosystem/presentations/index.html" 'https://docs.kujolang.ai/showcases/presentations/'
require_text "${output_dir}/ecosystem/cms/index.html" 'Abilities API'
require_text "${output_dir}/ecosystem/cms/index.html" 'WebMCP'
require_text "${output_dir}/ecosystem/cms/index.html" 'https://github.com/kujolang/cms/releases/tag/v1.2.1'
require_text "${output_dir}/ecosystem/cms/index.html" 'https://github.com/kujolang/cms-example'
require_text "${output_dir}/ecosystem/ability/index.html" 'Kujo Ability gives'
require_text "${output_dir}/ecosystem/ability/index.html" 'width="1916" height="821"'
require_text "${output_dir}/ecosystem/ability/index.html" 'https://docs.kujolang.ai/tools/ability/'
require_text "${output_dir}/ecosystem/skills/kujo-cms-workflows/index.html" 'CMS 1.2.0 includes framework-neutral sessions'
require_text "${output_dir}/llms.txt" 'https://kujolang.ai/ecosystem/cms/'
require_text "${output_dir}/llms.txt" 'https://kujolang.ai/ecosystem/skills/kujo-cms-workflows/'

require_text "${output_dir}/404.html" '<meta name="robots" content="noindex,follow">'
require_text "${output_dir}/404.html" 'href="/assets/sitekit/sitekit.css"'
require_text "${output_dir}/404.html" 'href="/assets/css/style.min.css?v='
require_text "${output_dir}/404.html" 'src="/assets/images/kujo-logomark.svg"'
require_text "${output_dir}/404.html" 'src="/assets/js/site.js?v='
require_text "${output_dir}/404.html" 'href="/favicon.ico"'
reject_text "${output_dir}/404.html" '<link rel="canonical"'
reject_text "${output_dir}/404.html" 'href="../'
reject_text "${output_dir}/404.html" 'src="../'

require_social_meta "${output_dir}/index.html" 'home'
require_social_meta "${output_dir}/ecosystem/index.html" 'ecosystem'
for section in primitives tooling showcase; do
	require_file "${output_dir}/ecosystem/${section}/index.html"
	require_social_meta "${output_dir}/ecosystem/${section}/index.html" "$section"
	require_text "${output_dir}/ecosystem/${section}/index.html" '"@type":"CollectionPage"'
	require_text "${output_dir}/ecosystem/${section}/index.html" 'class="card-grid ecosystem-card-grid"'
	require_text "${output_dir}/ecosystem/${section}/index.html" 'fetchpriority="high"'
	require_text "${output_dir}/ecosystem/${section}/index.html" 'width="1916" height="821"'
done

for section in primitives tooling showcase; do
	require_text "${output_dir}/llms.txt" "https://kujolang.ai/ecosystem/${section}/"
done

for publishing_tool in assetworks bluepencil dossier galleypack presswire readersignal storydesk versionseal; do
	tool_page="${output_dir}/ecosystem/${publishing_tool}/index.html"
	require_file "$tool_page"
	require_text "$tool_page" "https://github.com/kujolang/${publishing_tool}"
	require_text "$tool_page" "https://kujolang.ai/assets/images/social/${publishing_tool}.jpg"
	require_text "${output_dir}/sitemap.xml" "https://kujolang.ai/ecosystem/${publishing_tool}/"
	require_text "${output_dir}/llms.txt" "https://kujolang.ai/ecosystem/${publishing_tool}/"
	# Legacy record compatibility can mention 0.1.0 in prose. Reject stale
	# release/install targets instead of forbidding that historical version.
	reject_text "$tool_page" "/${publishing_tool}/releases/tag/v0.1.0"
	reject_text "$tool_page" '--branch v0.1.0'
	reject_text "$tool_page" '--branch=v0.1.0'
done
require_text "${output_dir}/ecosystem/readersignal/index.html" 'https://github.com/kujolang/readersignal/releases/tag/v0.3.1'
require_text "${output_dir}/ecosystem/readersignal/index.html" 'kennel add github:kujolang/readersignal@v0.3.1 --alias readersignal'
require_text "${output_dir}/ecosystem/readersignal/index.html" 'd501c2c46c51718ee10c4434f6cf9750bbd81453'
require_social_meta "${output_dir}/ethos/index.html" 'ethos'
require_social_meta "${output_dir}/writing/index.html" 'writing'
require_social_meta "${output_dir}/contact/index.html" 'contact'

social_card_count=$(find "${repo_root}/assets/images/social" -maxdepth 1 -type f -name '*.jpg' | wc -l | tr -d ' ')
expected_social_cards=$(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1], "utf8")).cards.length)' "${repo_root}/howl-social.json")
[[ "$social_card_count" == "$expected_social_cards" ]] || fail "expected ${expected_social_cards} social cards, found ${social_card_count}"

for social_card in "${repo_root}"/assets/images/social/*.jpg; do
	file "$social_card" | grep -Fq '1200x630' || fail "social card is not 1200x630: ${social_card}"
	card_bytes=$(wc -c < "$social_card" | tr -d ' ')
	(( card_bytes < 5242880 )) || fail "social card exceeds 5 MB: ${social_card}"
done
file "${repo_root}/assets/images/og.png" | grep -Fq '1200 x 630' || fail 'legacy og.png is not 1200x630'
node "${repo_root}/scripts/verify-social-cards.mjs" "${output_dir}" || fail 'exhaustive social card verification failed'

file "${output_dir}/favicon.ico" | grep -Fq '3 icons' || fail 'favicon.ico does not contain 16, 32, and 48px entries'
file "${output_dir}/favicon-16x16.png" | grep -Fq '16 x 16' || fail 'favicon-16x16.png has the wrong size'
file "${output_dir}/favicon-32x32.png" | grep -Fq '32 x 32' || fail 'favicon-32x32.png has the wrong size'
file "${output_dir}/favicon-48x48.png" | grep -Fq '48 x 48' || fail 'favicon-48x48.png has the wrong size'
file "${output_dir}/apple-touch-icon.png" | grep -Fq '180 x 180' || fail 'apple-touch-icon.png has the wrong size'
file "${output_dir}/android-chrome-192x192.png" | grep -Fq '192 x 192' || fail 'android-chrome-192x192.png has the wrong size'
file "${output_dir}/android-chrome-512x512.png" | grep -Fq '512 x 512' || fail 'android-chrome-512x512.png has the wrong size'
file "${output_dir}/maskable-icon-512x512.png" | grep -Fq '512 x 512' || fail 'maskable-icon-512x512.png has the wrong size'
file "${output_dir}/mstile-150x150.png" | grep -Fq '150 x 150' || fail 'mstile-150x150.png has the wrong size'
reject_text "${output_dir}/favicon.svg" '<text'
require_text "${output_dir}/favicon.svg" 'M178 234 L593 234'
cmp -s "${repo_root}/assets/icons/favicon.svg" "${output_dir}/favicon.svg" || fail 'root favicon.svg drifted from the generated icon asset'
node -e 'const fs=require("fs"); const m=JSON.parse(fs.readFileSync(process.argv[1], "utf8")); if (m.short_name !== "Kujo" || !m.icons.some((i) => i.sizes === "512x512" && i.purpose === "maskable")) process.exit(1)' "${output_dir}/site.webmanifest" || fail 'site.webmanifest is missing the Kujo maskable icon contract'

ecosystem_sources=$(find "${repo_root}/content/ecosystem" -maxdepth 1 -type f -name '*.md' | wc -l | tr -d ' ')
ecosystem_outputs=$(find "${output_dir}/ecosystem" -mindepth 1 -maxdepth 1 -type d ! -name skills ! -name workflows | wc -l | tr -d ' ')
primitive_count=$(grep -l '^section: "Primitives"$' "${repo_root}"/content/ecosystem/*.md | wc -l | tr -d ' ')
tooling_count=$(grep -l '^section: "Tooling"$' "${repo_root}"/content/ecosystem/*.md | wc -l | tr -d ' ')
showcase_count=$(grep -l '^section: "Showcase"$' "${repo_root}"/content/ecosystem/*.md | wc -l | tr -d ' ')
[[ "$ecosystem_sources" == 68 ]] || fail "expected 68 ecosystem sources, found ${ecosystem_sources}"
[[ "$ecosystem_outputs" == 72 ]] || fail "expected 68 project and 4 catalog output routes, found ${ecosystem_outputs}"
[[ "$primitive_count" == 16 ]] || fail "expected 16 primitive cards, found ${primitive_count}"
[[ "$tooling_count" == 36 ]] || fail "expected 36 tooling cards, found ${tooling_count}"
[[ "$showcase_count" == 11 ]] || fail "expected 11 showcase cards, found ${showcase_count}"

for source_file in "${repo_root}"/content/ecosystem/*.md; do
	image_path=$(sed -n 's/^featured_image: "\(.*\.webp\)"$/\1/p' "$source_file")
	[[ -n "$image_path" ]] || fail "missing WebP featured_image: ${source_file}"
	[[ -f "${repo_root}${image_path}" ]] || fail "missing featured image asset: ${image_path}"
done

for tool_page in "${output_dir}"/ecosystem/*/index.html; do
	tool_slug=$(basename "$(dirname "$tool_page")")
	if [[ "$tool_slug" == "skills" || "$tool_slug" == "workflows" || "$tool_slug" == "primitives" || "$tool_slug" == "tooling" || "$tool_slug" == "showcase" || "$tool_slug" == "factories" ]]; then
		continue
	fi
	require_social_meta "$tool_page" "$tool_slug"
	if [[ "$tool_slug" == "leash" || "$tool_slug" == "ward" ]]; then
		require_text "$tool_page" 'This repository is private. Public installation is not available.'
		reject_text "$tool_page" 'class="sk-button github-button"'
		reject_text "$tool_page" '"codeRepository":"https://github.com/'
		reject_text "$tool_page" "https://github.com/robertdevore/${tool_slug}"
	else
		require_text "$tool_page" 'class="copy-icon copy-icon--copy"'
		require_text "$tool_page" 'data-copy-status data-scramble-skip></span><button'
		require_text "$tool_page" 'class="sk-button github-button"'
		require_text "$tool_page" '<span>GitHub</span></a>'
		require_text "$tool_page" '"codeRepository":"https://github.com/'
	fi
	require_text "$tool_page" '>All '
	reject_text "$tool_page" 'View on GitHub'
	reject_text "$tool_page" 'View ecosystem'
	require_text "$tool_page" '"@type":"SoftwareSourceCode"'
	require_text "$tool_page" 'fetchpriority="high"'
	reject_text "$tool_page" 'Back to ecosystem'
done

skills_sources=$(find "${repo_root}/content/skills" -maxdepth 1 -type f -name '*.md' | wc -l | tr -d ' ')
workflow_sources=$(find "${repo_root}/content/workflows" -maxdepth 1 -type f -name '*.md' | wc -l | tr -d ' ')
skills_outputs=$(find "${output_dir}/ecosystem/skills" -mindepth 1 -maxdepth 1 -type d | wc -l | tr -d ' ')
workflow_outputs=$(find "${output_dir}/ecosystem/workflows" -mindepth 1 -maxdepth 1 -type d | wc -l | tr -d ' ')
[[ "$skills_sources" == 135 && "$skills_outputs" == 135 ]] || fail "expected 135 skill source and output routes, found ${skills_sources}/${skills_outputs}"
[[ "$workflow_sources" == 45 && "$workflow_outputs" == 45 ]] || fail "expected 44 workflow kits plus the operator route, found ${workflow_sources}/${workflow_outputs}"
require_text "${output_dir}/ecosystem/skills/index.html" "${skills_sources} / Released skills"
require_text "${output_dir}/ecosystem/skills/index.html" "Browse ${skills_sources} Kujo Agent Skills"
require_file "${output_dir}/ecosystem/skills/kujo-video-styles/index.html"
require_file "${output_dir}/ecosystem/skills/kujo-release-video/index.html"
require_file "${output_dir}/ecosystem/skills/videoops-media-provider-execution/index.html"
require_text "${output_dir}/ecosystem/skills/kujo-video-styles/index.html" "https://docs.kujolang.ai/collections/video-skills/"
require_text "${output_dir}/ecosystem/skills/kujo-video-styles/index.html" "feature-reveal"
require_social_meta "${output_dir}/ecosystem/skills/kujo-video-styles/index.html" "kujo-video-styles"
require_file "${output_dir}/ecosystem/workflows/owned-agent-project/index.html"
require_file "${output_dir}/ecosystem/workflows/publishing-house-operator/index.html"
require_text "${output_dir}/ecosystem/workflows/index.html" 'kujo-workflows 0.6.3'
require_text "${output_dir}/ecosystem/workflows/index.html" '44 / Released workflows'
require_text "${output_dir}/ecosystem/workflows/index.html" 'Every active workflow in the 0.6.3 release'
require_text "${output_dir}/ecosystem/workflows/owned-agent-project/index.html" 'in the 0.6.3 local technical preview'
require_text "${output_dir}/ecosystem/workflows/publishing-house-operator/index.html" 'Kujo Workflows 0.4.0 release'
require_social_meta "${output_dir}/ecosystem/workflows/owned-agent-project/index.html" 'owned-agent-project'
require_social_meta "${output_dir}/ecosystem/workflows/publishing-house-operator/index.html" 'publishing-house-operator'

require_file "${output_dir}/ecosystem/paperclip/index.html"
require_text "${output_dir}/ecosystem/paperclip/index.html" 'npx paperclipai plugin install @kujolang/paperclip'
require_text "${output_dir}/ecosystem/paperclip/index.html" 'paperclipai/paperclip/pull/12745'
require_text "${output_dir}/ecosystem/tooling/index.html" 'href="/ecosystem/paperclip/"'
require_text "${output_dir}/sitemap.xml" '/ecosystem/paperclip/'
require_text "${output_dir}/llms.txt" 'Kujo for Paperclip'
require_social_meta "${output_dir}/ecosystem/paperclip/index.html" 'paperclip'

for catalog_page in "${output_dir}/ecosystem/skills/index.html" "${output_dir}/ecosystem/workflows/index.html"; do
	require_text "$catalog_page" '"@type":"CollectionPage"'
	require_text "$catalog_page" 'target="_blank" rel="noopener">View repository</a>'
done

for skill_page in "${output_dir}"/ecosystem/skills/*/index.html; do
	skill_slug=$(basename "$(dirname "$skill_page")")
	require_social_meta "$skill_page" "$skill_slug"
	require_text "$skill_page" 'class="sk-button github-button"'
	require_text "$skill_page" '<span>GitHub</span></a>'
	require_text "$skill_page" '>All skills</a>'
	reject_text "$skill_page" 'View on GitHub'
	reject_text "$skill_page" 'View all skills'
	require_text "$skill_page" '"@type":"SoftwareSourceCode"'
	if [[ "$skill_slug" == kujo-release-video || "$skill_slug" == kujo-video-styles || "$skill_slug" == kujo-videoops-workflows || "$skill_slug" == videoops-* ]]; then
		require_text "$skill_page" 'skills-agent-guidance-library-'
		require_text "$skill_page" 'width="1916" height="821"'
	else
		require_text "$skill_page" 'width="1916" height="821"'
	fi
done

for workflow_page in "${output_dir}"/ecosystem/workflows/*/index.html; do
	workflow_slug=$(basename "$(dirname "$workflow_page")")
	require_social_meta "$workflow_page" "$workflow_slug"
	require_text "$workflow_page" 'class="sk-button github-button"'
	require_text "$workflow_page" '<span>GitHub</span></a>'
	require_text "$workflow_page" '>All workflows</a>'
	reject_text "$workflow_page" 'View on GitHub'
	reject_text "$workflow_page" 'View all workflows'
	require_text "$workflow_page" '"@type":"SoftwareSourceCode"'
	require_text "$workflow_page" 'width="1916" height="821"'
done

require_text "${output_dir}/assets/css/style.css" 'position: fixed;'
require_text "${output_dir}/assets/css/style.css" 'font-size: 96px;'
reject_text "${output_dir}/assets/css/style.css" 'body:has(.home-hero) .site-footer'
require_text "${output_dir}/assets/css/style.css" '.ethos-page .kujo-content > h2:first-child'
require_text "${output_dir}/assets/css/style.css" 'margin-block-start: auto;'
require_text "${output_dir}/assets/css/style.css" 'block-size: 100%;'
require_text "${output_dir}/assets/css/style.css" 'aspect-ratio: 16 / 9;'
require_text "${output_dir}/assets/css/style.css" 'aspect-ratio: 16 / 9;'
reject_text "${output_dir}/assets/css/style.css" '@keyframes grid-drift'
require_text "${output_dir}/assets/js/site.js" 'function enhanceCarousels()'
require_text "${output_dir}/assets/js/site.js" 'function enhanceScrollableCodeBlocks()'
require_text "${output_dir}/assets/js/site.js" "document.querySelectorAll('.kujo-content pre')"
require_text "${output_dir}/assets/css/style.css" 'grid-auto-columns: calc((100% - (2 * var(--sk-space-5))) / 3);'
require_text "${output_dir}/assets/css/style.css" '.ecosystem-section-title-link:hover'
require_text "${output_dir}/assets/css/style.css" '.hero-dither-canvas'
require_text "${output_dir}/assets/js/site.js" 'function enhanceHeroDither()'
require_text "${output_dir}/assets/js/site.js" ".home-hero__media, .page-hero__media, .tool-hero__media"
require_text "${output_dir}/assets/js/site.js" 'Math.sin(frame * 0.36) * 7'
require_text "${output_dir}/assets/js/site.js" 'Math.ceil(media.clientWidth / 4)'
require_text "${output_dir}/assets/js/site.js" 'now - lastTick >= 1000 / 4'
reject_text "${output_dir}/assets/js/site.js" 'now - lastTick >= 1000 / 14'
require_text "${output_dir}/assets/js/site.js" 'animationFrame = window.requestAnimationFrame(render)'
require_text "${output_dir}/assets/js/site.js" 'document.hidden'
require_text "${output_dir}/assets/js/site.js" 'visibilityObserver.observe(media)'
require_text "${output_dir}/assets/js/site.js" "canvas.dataset.ditherFrame = String(frame)"
require_text "${output_dir}/assets/js/site.js" 'function enhanceMonoScramble()'
require_text "${output_dir}/assets/js/site.js" "indexOf('departure mono')"
require_text "${output_dir}/assets/js/site.js" "duration: 680 + Math.min(420, original.length * 12)"
require_text "${output_dir}/assets/css/style.css" 'inset-block-start: var(--site-sticky-offset);'
require_text "${output_dir}/assets/css/style.css" 'grid-template-columns: minmax(0, 1fr) auto auto;'
require_text "${output_dir}/assets/css/style.css" 'grid-template-columns: repeat(2, minmax(0, 1fr));'
require_text "${output_dir}/assets/css/style.css" '.contact-grid .sk-feature-grid'
require_text "${output_dir}/assets/css/style.css" 'scrollbar-color: var(--sk-border-default) var(--sk-surface-card);'
require_text "${output_dir}/assets/css/style.css" '.agent-prompt-copy-field textarea::-webkit-scrollbar-thumb'
require_text "${output_dir}/assets/css/style.css" 'stroke: currentColor;'
require_text "${output_dir}/assets/js/site.js" "label.textContent = open ? 'Close' : 'Menu';"
reject_text "${output_dir}/assets/js/site.js" 'findMonoText(document.body)'

require_text "${output_dir}/assets/prompts/kujo-agent-onboarding.txt" 'default core and operating profiles'
require_text "${output_dir}/assets/prompts/kujo-agent-onboarding.txt" 'kujo doctor --json'

require_text "${output_dir}/contact/index.html" 'href="https://x.com/kujolang"'
require_text "${output_dir}/contact/index.html" 'href="https://github.com/kujolang"'
require_text "${output_dir}/contact/index.html" 'href="https://discord.gg/RqDgyb3BX"'
reject_text "${output_dir}/contact/index.html" 'href="https://discord.gg/kujolang"'

scan_paths=(
	"${repo_root}/templates"
	"${repo_root}/content/pages"
	"${repo_root}/content/ecosystem"
	"${repo_root}/content/posts"
	"${output_dir}/index.html"
	"${output_dir}/ecosystem/index.html"
	"${output_dir}/ethos"
	"${output_dir}/contact"
	"${output_dir}/writing"
)
existing_scan_paths=()
for scan_path in "${scan_paths[@]}"; do
	[[ -e "${scan_path}" ]] && existing_scan_paths+=("${scan_path}")
done

if command -v rg >/dev/null 2>&1; then
	obsolete_naming=$(rg -n 'K[-–—]U[-–—]J[-–—]O|\bKUJO\b|Security network' \
		"${existing_scan_paths[@]}" \
		--glob '*.html' --glob '*.md' --glob '*.txt' || true)
	else
	obsolete_naming=$(grep -REn 'K[-–—]U[-–—]J[-–—]O|\bKUJO\b|Security network' \
		--include='*.html' --include='*.md' --include='*.txt' \
		"${existing_scan_paths[@]}" || true)
fi
# A verified assertion intentionally compares to_upper("kujo") with "KUJO".
# Preserve that executable source without treating its string literal as branding.
obsolete_naming=$(printf '%s\n' "$obsolete_naming" | grep -v 'assert_equal(to_upper(' || true)
if [[ -n "${obsolete_naming}" ]]; then
	fail "found obsolete product naming or removed ecosystem entries"
fi

if command -v rg >/dev/null 2>&1; then
	unresolved_placeholders=$(rg -n -F '{{' "$output_dir" --glob '*.html' || true)
	else
	unresolved_placeholders=$(grep -RInF '{{' "$output_dir" --include='*.html' || true)
fi
if [[ -n "${unresolved_placeholders}" ]]; then
	fail "found unresolved template placeholders"
fi

# Inspect visible copy; SVG path coordinates can resemble version numbers.
python3 - "${output_dir}/ecosystem/ability/index.html" <<'PYVERSIONS'
from html.parser import HTMLParser
from pathlib import Path
import re
import sys

class MainText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_main = False
        self.parts = []
    def handle_starttag(self, tag, attrs):
        if tag == "main":
            self.in_main = True
    def handle_endtag(self, tag):
        if tag == "main":
            self.in_main = False
    def handle_data(self, data):
        if self.in_main:
            self.parts.append(data)

parser = MainText()
parser.feed(Path(sys.argv[1]).read_text())
if re.search(r"\bv?\d+\.\d+(?:\.\d+)?\b", " ".join(parser.parts)):
    raise SystemExit("Ability product copy contains a version number")
PYVERSIONS

require_text "${output_dir}/ecosystem/ability/index.html" "SSG publishes inspect, validate, and approval-gated build definitions."

# Published runtime and experimental companion boundaries stay distinct.
require_text "${output_dir}/ecosystem/kujo/index.html" "@kujolang/kujo-runtime@1.11.0"
require_text "${output_dir}/ecosystem/kujo/index.html" "private/unpublished"
require_text "${output_dir}/ecosystem/kujo/index.html" "Windows x64"

require_text "${output_dir}/ecosystem/kujo/index.html" "<!--email_off-->"

# Keep SSG release setup and catalog discovery aligned.
require_text "${output_dir}/ecosystem/ssg/index.html" "https://github.com/kujolang/ssg/releases/tag/v1.2.2"
require_text "${output_dir}/ecosystem/ssg/index.html" "npm ci --ignore-scripts"
require_text "${output_dir}/ecosystem/ssg/index.html" "esbuild 0.28.2"

require_text "${output_dir}/ecosystem/intake/index.html" "https://github.com/kujolang/intake/releases/tag/v0.4.0"
require_text "${output_dir}/ecosystem/intake/index.html" "Node.js 22.23.4"

# Source uses Git/npm; its public release and images must remain discoverable.
require_text "${output_dir}/ecosystem/source/index.html" "https://github.com/kujolang/source/releases/tag/v0.2.0"
require_text "${output_dir}/ecosystem/source/index.html" "Node.js 22"
require_text "${output_dir}/ecosystem/source/index.html" "<title>Source — Git Review for Agent Contributions | Kujolang.ai</title>"
require_text "${output_dir}/ecosystem/source/index.html" "not a Kennel-installable"
require_text "${output_dir}/ecosystem/source/index.html" '/assets/images/social/source.jpg'
require_text "${output_dir}/ecosystem/source/index.html" 'width="1916" height="821"'


require_file "${output_dir}/ecosystem/kujo-opencode/index.html"
require_text "${output_dir}/ecosystem/kujo-opencode/index.html" 'npm install --global @kujolang/kujo-opencode@0.2.1'
require_text "${output_dir}/ecosystem/kujo-opencode/index.html" 'images/opencode-approval-workbench-'
require_text "${output_dir}/ecosystem/kujo-opencode/index.html" 'width="1916" height="821"'
require_text "${output_dir}/ecosystem/tooling/index.html" 'href="/ecosystem/kujo-opencode/"'
require_text "${output_dir}/sitemap.xml" '/ecosystem/kujo-opencode/'
require_social_meta "${output_dir}/ecosystem/kujo-opencode/index.html" 'kujo-opencode'

# Require an accessible player rather than escaped Markdown HTML.
require_text "${output_dir}/ecosystem/website-cloner/index.html" '<video controls playsinline preload="none"'
require_text "${output_dir}/ecosystem/website-cloner/index.html" 'kind="captions"'
require_text "${output_dir}/ecosystem/website-cloner/index.html" 'Video transcript'
require_text "${output_dir}/ecosystem/website-cloner/index.html" '"@type": "VideoObject"'
reject_text "${output_dir}/ecosystem/website-cloner/index.html" 'WEBSITE_CLONER_DEMO'
reject_text "${output_dir}/ecosystem/website-cloner/index.html" '&lt;video'
reject_text "${output_dir}/index.html" 'home-cloner'

require_text "${output_dir}/ecosystem/factories/index.html" 'id="choose"'
require_text "${output_dir}/ecosystem/factories/index.html" 'aria-label="Factory comparison"'

require_file "${output_dir}/ecosystem/kujo-hermes/index.html"
require_text "${output_dir}/ecosystem/kujo-hermes/index.html" 'hermes plugins install kujolang/kujo-hermes'
require_text "${output_dir}/ecosystem/kujo-hermes/index.html" 'width="1916" height="821"'
require_text "${output_dir}/ecosystem/tooling/index.html" 'href="/ecosystem/kujo-hermes/"'
require_text "${output_dir}/sitemap.xml" '/ecosystem/kujo-hermes/'
require_social_meta "${output_dir}/ecosystem/kujo-hermes/index.html" 'kujo-hermes'
for integration in kujo-gemini-cli kujo-kiro kujo-grokbuild kujo-openclaw; do
	integration_html="${output_dir}/ecosystem/${integration}/index.html"
	require_file "$integration_html"
	require_file "${output_dir}/assets/videos/${integration}-walkthrough.mp4"
	require_file "${output_dir}/assets/videos/${integration}-walkthrough.vtt"
	require_file "${output_dir}/assets/images/${integration}-walkthrough-poster.jpg"
	require_text "$integration_html" 'width="1916" height="821"'
	require_text "$integration_html" 'kind="captions"'
	require_text "$integration_html" '"@type": "VideoObject"'
	reject_text "$integration_html" 'INTEGRATION_WALKTHROUGH'
	require_text "${output_dir}/ecosystem/tooling/index.html" "href=\"/ecosystem/${integration}/\""
	require_text "${output_dir}/integrations/index.html" "href=\"/ecosystem/${integration}/\""
	require_text "${output_dir}/sitemap.xml" "/ecosystem/${integration}/"
	require_social_meta "$integration_html" "$integration"
done

require_text "${output_dir}/integrations/index.html" 'href="/ecosystem/kujo-openclaw/#walkthrough"'
require_text "${output_dir}/integrations/index.html" '<!--email_off--><code>openclaw plugins install clawhub:kujo-openclaw@0.11.0 --accept-capabilities</code><!--/email_off-->'
require_text "${output_dir}/ecosystem/kujo-openclaw/index.html" 'class="sk-hero tool-hero tool-hero--featured-art"'
require_text "${output_dir}/ecosystem/kujo-openclaw/index.html" '<figure id="walkthrough">'
for openclaw_page in "${output_dir}/integrations/index.html" "${output_dir}/ecosystem/kujo-openclaw/index.html"; do
	require_text "$openclaw_page" 'openclaw plugins install clawhub:kujo-openclaw@0.11.0 --accept-capabilities'
	require_text "$openclaw_page" 'https://github.com/kujolang/kujo-openclaw/releases/tag/v0.11.1'
done

python3 "${repo_root}/scripts/verify-sitekit.py" "$output_dir" || fail 'SiteKit integrity check failed'

if (( failures > 0 )); then
	printf 'Site contract failed with %d issue(s).\n' "$failures" >&2
	exit 1
fi

printf 'Site contract passed.\n'
