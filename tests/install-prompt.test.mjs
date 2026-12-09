import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../assets/js/site.js', import.meta.url), 'utf8');

function fixture() {
  const field = { dataset: {}, value: '' };
  const copy = { disabled: true };
  const dialog = { focus() {} };
  const modal = () => ({
    hidden: true,
    querySelector: selector => ({
      '[role="dialog"]': dialog,
      '[data-agent-prompt-text]': field,
      '[data-copy-agent-prompt]': copy,
    })[selector],
    querySelectorAll: () => [],
    addEventListener() {},
  });
  const quick = modal();
  const agent = modal();
  const requests = [];
  let open;
  const link = {
    href: 'https://example.test/assets/prompts/onboarding.txt',
    addEventListener(_name, click) { open = click; },
  };
  const document = {
    querySelector: selector => ({
      '[data-quick-install-modal]': quick,
      '[data-agent-prompt-modal]': agent,
    })[selector] ?? null,
    querySelectorAll: selector => selector === '[data-agent-prompt-open]' ? [link] : [],
    body: { classList: { add() {} } },
    dispatchEvent() {},
  };
  runInNewContext(script, {
    document, Event,
    window: { matchMedia: () => ({ matches: false }), addEventListener() {} },
    fetch: () => new Promise(resolve => requests.push(resolve)),
  });
  return { field, copy, requests, open: () => open({ preventDefault() {} }) };
}

const flush = () => new Promise(resolve => setImmediate(resolve));

test('reopening the prompt while it loads reuses one request', async () => {
  const page = fixture();
  assert.equal(page.requests.length, 0);
  page.open();
  page.open();
  assert.equal(page.requests.length, 1);
  page.requests[0]({ ok: true, text: async () => ' Example prompt. ' });
  await flush();
  assert.equal(page.field.value, 'Example prompt.');
  assert.equal(page.copy.disabled, false);
  page.open();
  assert.equal(page.requests.length, 1);
});

test('reopening the prompt retries after an unsuccessful response', async () => {
  const page = fixture();
  page.open();
  page.requests[0]({ ok: false });
  await flush();
  assert.match(page.field.value, /could not be loaded/);
  assert.equal(page.copy.disabled, true);
  page.open();
  assert.equal(page.requests.length, 2);
});
