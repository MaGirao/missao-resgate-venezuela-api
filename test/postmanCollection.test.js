import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const collectionPath = new URL(
  '../postman/missao-resgate-venezuela.postman_collection.json',
  import.meta.url,
);

function flattenRequests(items) {
  return items.flatMap((item) => (
    item.request ? [item] : flattenRequests(item.item ?? [])
  ));
}

test('coleção Postman possui JSON válido e fluxo completo', async () => {
  const content = await readFile(collectionPath, 'utf8');
  const collection = JSON.parse(content);
  const requests = flattenRequests(collection.item);

  assert.equal(
    collection.info.schema,
    'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
  );
  assert.equal(requests.length, 18);
  assert.equal(
    collection.variable.some(
      (variable) => variable.key === 'baseUrl'
        && variable.value === 'http://localhost:3000',
    ),
    true,
  );

  requests.forEach((item) => {
    assert.equal(String(item.request.url).startsWith('{{baseUrl}}/'), true);
    assert.equal(item.event?.some((event) => event.listen === 'test'), true);

    if (item.request.body?.mode === 'raw') {
      assert.doesNotThrow(() => JSON.parse(item.request.body.raw));
    }
  });

  assert.equal(content.includes("set('pessoaId'"), true);
  assert.equal(content.includes("set('avistamentoId'"), true);
  assert.equal(content.includes("set('localApoioId'"), true);
  assert.equal(content.includes('Fictíc'), true);
});
