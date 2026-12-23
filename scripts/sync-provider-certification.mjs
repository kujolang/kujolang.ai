import { readFileSync, writeFileSync } from 'node:fs';

const [, , manifestPath, revision, mode] = process.argv;
if (!manifestPath || !/^[a-f0-9]{40}$/.test(revision ?? '')) {
  throw Error('Usage: node scripts/sync-provider-certification.mjs <certification.json> <AI SDK commit> [--check]');
}
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
if (manifest.schema_version !== 1) throw Error('Unsupported provider certification schema');
const target = 'assets/data/providers.json';
const original = readFileSync(target, 'utf8');
const existing = new Map(JSON.parse(original).filter(row => row.package !== 'ai-sdk').map(row => [row.id, row]));
// Offline installation pins are independent of the SDK's live certification ratings.
const releases = JSON.parse(readFileSync('assets/data/provider-releases.json', 'utf8'));
if (releases.aiSDK !== revision) throw Error('Review provider install pins for this SDK revision');
const pins = new Map(releases.rows.map(({provider, tag}) => ['github:kujolang/' + provider, tag]));
function installSource(source) {
  const name = source.split('@')[0];
  const tag = pins.get(name);
  if (!tag) return source;
  if (!/^v\d+\.\d+\.\d+$/.test(tag)) throw Error('Invalid provider release tag');
  pins.delete(name);
  return name + '@' + tag;
}
const seen = new Set();
const repo = 'https://github.com/kujolang/ai-sdk';
const setupGuide = 'https://docs.kujolang.ai/ecosystem/providers/#configure-a-provider';
const lobeIcons = 'https://raw.githubusercontent.com/lobehub/lobe-icons/9752d967494e48d8f83f2808feb2b0207bf70997/packages/static-svg/icons/';
const expansionLobeIcons = 'https://raw.githubusercontent.com/lobehub/lobe-icons/5034719d101444e1e5931831bdc1a858c9111f8a/packages/static-svg/icons/';
const simpleIcons = 'https://raw.githubusercontent.com/simple-icons/simple-icons/0f54c2ddbf50ec971b8ae81da3188617a0aead10/icons/';
const svgLogos = 'https://raw.githubusercontent.com/gilbarbara/logos/875d71c5a8e4aa90a33f8b3ea15b8945de9cc183/logos/';
const logos = {
  'alibaba-cloud': expansionLobeIcons + 'alibabacloud-color.svg',
  'volcengine': expansionLobeIcons + 'volcengine-color.svg',
  'tencent-tokenhub': expansionLobeIcons + 'tencentcloud-color.svg',
  'sambanova': expansionLobeIcons + 'sambanova-color.svg',
  'nebius': expansionLobeIcons + 'nebius.svg',
  'digitalocean': simpleIcons + 'digitalocean.svg',
  'friendli': expansionLobeIcons + 'friendli.svg',
  'featherless': expansionLobeIcons + 'featherless-color.svg',
  'inference-net': 'https://inference.net/graphics/brand/inference-lockup-color-on-light.svg',
  'sagemaker': 'https://awsfundamentals.com/assets/aws-icons/Arch_Amazon-SageMaker_64.svg',
  'databricks': simpleIcons + 'databricks.svg',
  'snowflake-cortex': expansionLobeIcons + 'snowflake-color.svg',
  'ibm-watsonx': expansionLobeIcons + 'ibm.svg',
  'oracle-oci': svgLogos + 'oracle.svg',
  'sap-ai-core': simpleIcons + 'sap.svg',
  'vercel-ai-gateway': expansionLobeIcons + 'vercel.svg',
  'litellm-proxy': 'https://docs.litellm.ai/img/brand/litellm-monogram-blue.svg',
  'portkey': 'https://cfassets.portkey.ai/logo/dew-color.svg',
  'opencode-go': expansionLobeIcons + 'opencode.svg',
  'docker-model-runner': simpleIcons + 'docker.svg',
  'mlx-lm': 'https://raw.githubusercontent.com/ml-explore/mlx/14e9a565077f0bcff9537c942ad8e83914a33eb4/docs/logo/mlx_logo.svg',
  'llamafile': 'https://raw.githubusercontent.com/mozilla-ai/llamafile/859c248046c8d2af6a899d5618d772cbb3ec3ee2/llamafile/llamafile.svg',
  'lemonade': 'https://raw.githubusercontent.com/lemonade-sdk/lemonade/82a28a43e290eff993e1a15de40f2d7cb2459ec6/src/app/assets/logo.svg',
  'xinference': expansionLobeIcons + 'xinference-color.svg',
  'nvidia-triton': expansionLobeIcons + 'nvidia-color.svg',
  'elevenlabs': expansionLobeIcons + 'elevenlabs.svg',
  'deepgram': simpleIcons + 'deepgram.svg',
  'assemblyai': expansionLobeIcons + 'assemblyai-color.svg',
  'cartesia': svgLogos + 'cartesia-icon.svg',
  'gladia': 'https://www.gladia.io/favicon.svg',
  'fish-audio': expansionLobeIcons + 'fishaudio.svg',
  'hume': 'https://dev.hume.ai/_fern-files/hume.docs.buildwithfern.com/40d6564295bee3a387f43b052c5854bca939b0409326c5a6197bf525be163086/docs/assets/logo-light-mode.svg',
  'black-forest-labs': 'https://bfl.ai/icon0.svg?7e050ff634b43f18',
  'stability-ai': expansionLobeIcons + 'stability-color.svg',
  'recraft': expansionLobeIcons + 'recraft.svg',
  'runway': expansionLobeIcons + 'runway.svg',
  'luma': expansionLobeIcons + 'luma-color.svg',
  'kling': expansionLobeIcons + 'kling-color.svg',
  'heygen': 'https://dynamic.heygen.ai/Heygen%20Brand-kit/heygen-brandkit.zip#heygen-brandkit/heygen-symbol-blue-logo.svg',
  'prodia': 'https://prodia.com/assets/mark.svg',
  'lm-studio': lobeIcons + 'lmstudio.svg',
  vllm: lobeIcons + 'vllm-color.svg',
  'llama-cpp': 'https://raw.githubusercontent.com/ggml-org/llama.brand/9e91eb167731ae69a3f2108b3b577b6baf32dede/logo/svg/icon/icon-light.svg',
  sglang: 'https://raw.githubusercontent.com/sgl-project/sglang/d675c98bc76df951eec83196063cf2e546e0753d/assets/logo_square.svg',
  moonshot: lobeIcons + 'kimi-color.svg',
  minimax: lobeIcons + 'minimax-color.svg',
  siliconflow: lobeIcons + 'siliconcloud-color.svg',
  novita: lobeIcons + 'novita-color.svg',
  voyage: lobeIcons + 'voyage-color.svg',
  jina: lobeIcons + 'jina.svg',
};

const descriptions = {
  'llama-cpp': 'Run GGUF models locally with llama-server. Tool calling depends on the model and chat template. Embeddings require a pooling mode.',
  jina: 'Generate embeddings, rerank documents, or extract text from a URL with Jina Reader. Set a Jina API key for authenticated requests.',
};
const records = manifest.providers.map(provider => {
  if (seen.has(provider.id)) throw Error('Duplicate provider ' + provider.id);
  seen.add(provider.id);
  const prior = existing.get(provider.id);
  if (!prior && typeof provider.base_url !== 'string') throw Error('Missing base provider starter ' + provider.id);
  if (!prior && !logos[provider.id]) throw Error('Missing SVG provenance for ' + provider.id);
  const nativeOperation = provider.setup.mode === 'native_operation';
  const script = provider.capabilities.chat === 'unsupported' ? 'embed' : 'chat';
  const quickstart = 'KUJO_MODULE_PATH="$PWD/src" kujo run examples/provider_quickstart.kujo -- ' + provider.id;
  const command = nativeOperation
    ? quickstart + ' setup | jq -r .starter'
    : quickstart + ' ' + script + ' YOUR_MODEL_ID';
  const starter = {
    id: provider.id,
    package: 'ai-sdk',
    repo: repo + '/tree/' + revision,
    protocol: nativeOperation ? 'Native API' : provider.integration_type === 'native' ? 'Native retrieval' : 'OpenAI-compatible',
    install: 'git clone ' + repo + '.git\ncd ai-sdk\ngit checkout ' + revision,
    code: command,
    description: descriptions[provider.id] ?? provider.limitations,
    ...(logos[provider.id] && {
      logo: '/assets/images/providers/' + provider.id + '.svg',
      logo_source: logos[provider.id],
    }),
  };
  return {
    ...(prior ?? starter),
    setup: setupGuide,
    ...(prior && {
      install: 'kujo run "$KENNEL_SCRIPT" -- add ' + installSource(provider.setup.source) + ' --alias ' + provider.setup.alias +
        '\nkujo run "$KENNEL_SCRIPT" -- install',
    }),
    name: provider.name,
    category: provider.category,
    docs: provider.documentation_url,
    integration: provider.integration_type,
    verification: provider.live_status,
    verifiedDate: provider.verification_date,
    capabilities: Object.keys(provider.capabilities).filter(key => ['verified', 'experimental'].includes(provider.capabilities[key])),
    certificationRevision: revision,
  };
});
if (pins.size) throw Error("Unmatched provider release pins: " + [...pins.keys()].join(", "));
for (const id of existing.keys()) {
  if (!seen.has(id)) throw Error('Provider absent from certification manifest ' + id);
}
const output = '[\n' + records.map(record => '  ' + JSON.stringify(record)).join(',\n') + '\n]\n';
if (mode === '--check') {
  if (output !== original) throw Error('Provider directory differs from the supplied certification manifest');
} else {
  writeFileSync(target, output);
}
