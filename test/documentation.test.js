import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';

import { app } from '../src/app.js';

let server;
let baseUrl;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', resolve);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

function resolveLocalReference(document, reference) {
  return reference
    .replace('#/', '')
    .split('/')
    .reduce((value, key) => value?.[key], document);
}

function collectReferences(value, references = []) {
  if (Array.isArray(value)) {
    value.forEach((item) => collectReferences(item, references));
  } else if (value && typeof value === 'object') {
    if (typeof value.$ref === 'string') {
      references.push(value.$ref);
    }
    Object.values(value).forEach((item) => collectReferences(item, references));
  }
  return references;
}

test('expõe uma especificação OpenAPI completa e consistente', async () => {
  const response = await fetch(`${baseUrl}/docs.json`);
  const document = await response.json();

  assert.equal(response.status, 200);
  assert.equal(document.openapi, '3.1.0');

  const methods = new Set(['get', 'post', 'put', 'patch', 'delete']);
  const operationCount = Object.values(document.paths).reduce(
    (total, path) => total + Object.keys(path).filter((key) => methods.has(key)).length,
    0,
  );
  assert.equal(operationCount, 21);

  const references = collectReferences(document);
  references.forEach((reference) => {
    assert.equal(reference.startsWith('#/'), true);
    assert.notEqual(resolveLocalReference(document, reference), undefined);
  });
});

test('serve a interface HTML do Swagger', async () => {
  const response = await fetch(`${baseUrl}/docs`);
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type')?.includes('text/html'), true);
  assert.equal(html.includes('Missão Resgate Venezuela API'), true);
});
