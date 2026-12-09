import fs from 'node:fs';
const records = JSON.parse(fs.readFileSync('assets/data/providers.json', 'utf8'));
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cards = records.map(p => {
  const logo = p.logo ? `<img src="${escape(p.logo)}" alt="" width="56" height="56" loading="lazy">` : '';
  const setup = p.setup ? `<a href="${escape(p.setup)}">Setup</a>` : '';
  return `<article class="provider-card" id="provider-${escape(p.id)}" data-provider-record="${escape(p.id)}"><div class="provider-card__top"><span class="provider-logo">${logo}</span><span class="sk-badge">${escape(p.category)}</span></div><h3>${escape(p.name)}</h3><p class="provider-card__description">${escape(p.description)}</p><p><code>${escape(p.package)}</code> · ${escape(p.protocol)}</p><div class="provider-card__footer"><a href="${escape(p.repo)}">Package source</a><a href="${escape(p.docs)}">Provider docs</a>${setup}</div><button type="button" class="sk-button" data-provider-id="${escape(p.id)}" hidden>Open ${escape(p.name)} starter</button></article>`;
}).join('\n');
const schema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Kujo provider integrations',
  numberOfItems: records.length,
  itemListElement: records.map((provider, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: provider.name,
    url: 'https://kujolang.ai/providers/#provider-' + provider.id,
  })),
};
const structuredData = '<script type="application/ld+json" data-provider-schema>' +
  JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>';
const template = 'templates/page-providers.html';
const original = fs.readFileSync(template, 'utf8');
const rendered = original
  .replace(/data-provider-total>[^<]*</, `data-provider-total>${records.length}<`)
  .replace(/data-provider-count>[^<]*</, `data-provider-count>${records.length} integrations<`)
  .replace(/<!-- PROVIDER SCHEMA START -->[\s\S]*?<!-- PROVIDER SCHEMA END -->/,
    `<!-- PROVIDER SCHEMA START -->\n${structuredData}\n<!-- PROVIDER SCHEMA END -->`)
  .replace(/<!-- PROVIDERS START -->[\s\S]*?<!-- PROVIDERS END -->/,
    `<!-- PROVIDERS START -->\n${cards}\n<!-- PROVIDERS END -->`);
const content = 'content/pages/03-providers.md';
const page = fs.readFileSync(content, 'utf8');
const metadata = page.replace(/(description: "Browse )\d+( Kujo provider integrations)/,
  (_, before, after) => before + records.length + after);
if (process.argv.includes('--check')) {
  if (original !== rendered || page !== metadata) {
    throw Error('Stale static provider directory; run npm run providers:generate');
  }
} else {
  if (original !== rendered) fs.writeFileSync(template, rendered);
  if (page !== metadata) fs.writeFileSync(content, metadata);
}
