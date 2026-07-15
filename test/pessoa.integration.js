import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';

import { app } from '../src/app.js';
import { prisma } from '../src/config/prisma.js';

let server;
let baseUrl;
let pessoaId;

const pessoaFicticia = {
  nome: `Lucía Esperanza Fictícia ${Date.now()}`,
  idade: 29,
  descricaoFisica: 'Cabelos castanhos e mochila azul, descrição simulada.',
  cidadeOrigem: 'Ciudad Aurora Fictícia',
  localDesaparecimento: 'Praça Central Simulada',
  dataDesaparecimento: '2026-07-01T14:00:00.000Z',
  informacoesAdicionais: 'Cadastro criado exclusivamente para teste acadêmico.',
};

async function request(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options);
  const body = response.status === 204 ? null : await response.json();
  return { response, body };
}

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', resolve);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (pessoaId) {
    await prisma.pessoa.deleteMany({ where: { id: pessoaId } });
  }
  await prisma.$disconnect();
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('executa o fluxo completo do CRUD de pessoas', async () => {
  const creation = await request('/api/pessoas', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(pessoaFicticia),
  });

  assert.equal(creation.response.status, 201);
  assert.equal(creation.body.nome, pessoaFicticia.nome);
  pessoaId = creation.body.id;

  const listing = await request('/api/pessoas');
  assert.equal(listing.response.status, 200);
  assert.equal(listing.body.pagina_atual, 1);
  assert.equal(listing.body.itens_por_pagina, 10);
  assert.equal(listing.body.total_registros >= 1, true);
  assert.equal(listing.body.total_paginas >= 1, true);
  assert.equal(listing.body.dados.some((pessoa) => pessoa.id === pessoaId), true);

  const filteredListing = await request(
    '/api/pessoas?page=1&limit=5&nome=Esperanza&status=DESAPARECIDA&cidade=Aurora&idadeMin=20&idadeMax=30',
  );
  assert.equal(filteredListing.response.status, 200);
  assert.equal(filteredListing.body.itens_por_pagina, 5);
  assert.equal(filteredListing.body.total_registros >= 1, true);
  assert.equal(
    filteredListing.body.dados.every(
      (pessoa) => pessoa.idade >= 20 && pessoa.idade <= 30,
    ),
    true,
  );

  const detail = await request(`/api/pessoas/${pessoaId}`);
  assert.equal(detail.response.status, 200);
  assert.equal(detail.body.id, pessoaId);

  const statusUpdate = await request(`/api/pessoas/${pessoaId}/status`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ status: 'LOCALIZADA' }),
  });
  assert.equal(statusUpdate.response.status, 200);
  assert.equal(statusUpdate.body.status, 'LOCALIZADA');

  const update = await request(`/api/pessoas/${pessoaId}`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ idade: 30 }),
  });
  assert.equal(update.response.status, 200);
  assert.equal(update.body.idade, 30);

  const deletion = await request(`/api/pessoas/${pessoaId}`, {
    method: 'DELETE',
  });
  assert.equal(deletion.response.status, 204);
  pessoaId = undefined;

  const missing = await request(`/api/pessoas/${creation.body.id}`);
  assert.equal(missing.response.status, 404);
  assert.deepEqual(missing.body, { erro: 'Pessoa não encontrada', status: 404 });
});

test('rejeita idade maior que 120', async () => {
  const result = await request('/api/pessoas', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ...pessoaFicticia, idade: 121 }),
  });

  assert.equal(result.response.status, 400);
  assert.equal(result.body.erro, 'Dados inválidos');
  assert.equal(result.body.detalhes[0].campo, 'idade');
});

test('rejeita parâmetros inválidos de paginação e faixa etária', async () => {
  const invalidPage = await request('/api/pessoas?page=0');
  assert.equal(invalidPage.response.status, 400);
  assert.equal(invalidPage.body.detalhes[0].campo, 'page');

  const invalidAgeRange = await request(
    '/api/pessoas?idadeMin=50&idadeMax=20',
  );
  assert.equal(invalidAgeRange.response.status, 400);
  assert.equal(invalidAgeRange.body.detalhes[0].campo, 'idadeMax');
});
