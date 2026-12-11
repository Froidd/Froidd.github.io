// Run with: node --test worker/index.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from './index.js';

const sent = [];
const env = {
  ASSETS: { fetch: () => new Response('site') },
  EMAIL: { send: async (msg) => { sent.push(msg); return { messageId: 'x' }; } },
};
const post = (body) => worker.fetch(new Request('https://froiddev.site/api/contact', {
  method: 'POST', body: JSON.stringify(body),
}), env);
const ok = { name: 'Ana', email: 'ana@example.com', subject: 'Hola', message: 'Línea 1\nLínea 2' };

test('sends with [SITE] subject, untouched body and reply-to', async () => {
  assert.equal((await post(ok)).status, 200);
  const msg = sent.pop();
  assert.equal(msg.to, 'froiddev@froiddev.site');
  assert.equal(msg.subject, '[SITE] Hola');
  assert.equal(msg.text, 'Línea 1\nLínea 2');
  assert.equal(msg.replyTo.email, 'ana@example.com');
});

test('rejects bad input without sending', async () => {
  for (const bad of [{ ...ok, email: 'nope' }, { ...ok, subject: 'a\r\nBcc: x@y.z' }, { ...ok, message: '' }, { ...ok, message: 'x'.repeat(5001) }, null]) {
    assert.equal((await post(bad)).status, 400);
  }
  assert.equal(sent.length, 0);
});

test('honeypot is accepted silently, other paths serve the site', async () => {
  assert.equal((await post({ ...ok, website: 'spam' })).status, 200);
  assert.equal(sent.length, 0);
  assert.equal(await (await worker.fetch(new Request('https://froiddev.site/'), env)).text(), 'site');
});
