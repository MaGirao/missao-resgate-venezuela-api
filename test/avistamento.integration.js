import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { after, before, test } from 'node:test';

import { app } from '../src/app.js';
import { prisma } from '../src/config/prisma.js';

let server;
let baseUrl;
let pessoaId;
let avistamentoId;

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

  const pessoa = await prisma.pessoa.create({
    data: {
      nome: `Valentina Horizonte Fictícia ${Date.now()}`,
      idade: 41,
      descricaoFisica: 'Descrição física inteiramente simulada.',
      cidadeOrigem: 'Villa Amanecer Fictícia',
      localDesaparecimento: 'Estação Comunitária Simulada',
      dataDesaparecimento: new Date('2026-06-25T10:00:00.000Z'),
    },
  });
  pessoaId = pessoa.id;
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

test('executa o fluxo completo de avistamentos', async () => {
  const creation = await request(`/api/pessoas/${pessoaId}/avistamentos`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      dataAvistamento: '2026-07-02T16:30:00.000Z',
      local: 'Mercado Solidário Fictício',
      descricao: 'Relato acadêmico de avistamento totalmente simulado.',
      nomeInformante: 'Informante Fictício 01',
      contatoInformante: '+00 000 000 0000',
    }),
  });

  assert.equal(creation.response.status, 201);
  assert.equal(creation.body.pessoaId, pessoaId);
  avistamentoId = creation.body.id;

  const history = await request(`/api/pessoas/${pessoaId}/avistamentos`);
  assert.equal(history.response.status, 200);
  assert.equal(
    history.body.some((avistamento) => avistamento.id === avistamentoId),
    true,
  );

  const detail = await request(`/api/avistamentos/${avistamentoId}`);
  assert.equal(detail.response.status, 200);
  assert.equal(detail.body.id, avistamentoId);

  const update = await request(`/api/avistamentos/${avistamentoId}`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ local: 'Abrigo Esperança Simulado' }),
  });
  assert.equal(update.response.status, 200);
  assert.equal(update.body.local, 'Abrigo Esperança Simulado');

  const deletion = await request(`/api/avistamentos/${avistamentoId}`, {
    method: 'DELETE',
  });
  assert.equal(deletion.response.status, 204);

  const missing = await request(`/api/avistamentos/${avistamentoId}`);
  assert.equal(missing.response.status, 404);
  assert.deepEqual(missing.body, {
    erro: 'Avistamento não encontrado',
    status: 404,
  });
  avistamentoId = undefined;
});

test('rejeita avistamento para pessoa inexistente', async () => {
  const result = await request(`/api/pessoas/${randomUUID()}/avistamentos`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      dataAvistamento: '2026-07-02T16:30:00.000Z',
      local: 'Local Fictício',
      descricao: 'Relato fictício para teste de validação.',
    }),
  });

  assert.equal(result.response.status, 404);
  assert.deepEqual(result.body, { erro: 'Pessoa não encontrada', status: 404 });
});
