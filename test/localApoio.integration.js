import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';

import { app } from '../src/app.js';
import { prisma } from '../src/config/prisma.js';

let server;
let baseUrl;
let localId;

const localFicticio = {
  nome: `Abrigo Horizonte Fictício ${Date.now()}`,
  tipo: 'Abrigo temporário simulado',
  endereco: 'Avenida Acadêmica, 1000 - endereço fictício',
  cidade: 'Ciudad Esperanza Fictícia',
  telefone: '+00 000 000 0000',
  horarioFuncionamento: 'Todos os dias, das 08h às 20h',
  descricao: 'Local criado exclusivamente para teste acadêmico.',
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
  if (localId) {
    await prisma.localApoio.deleteMany({ where: { id: localId } });
  }
  await prisma.$disconnect();
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('executa o fluxo completo de locais de apoio', async () => {
  const creation = await request('/api/locais-apoio', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(localFicticio),
  });

  assert.equal(creation.response.status, 201);
  assert.equal(creation.body.nome, localFicticio.nome);
  localId = creation.body.id;

  const listing = await request(
    '/api/locais-apoio?nome=Horizonte&tipo=abrigo&cidade=Esperanza',
  );
  assert.equal(listing.response.status, 200);
  assert.equal(listing.body.some((local) => local.id === localId), true);

  const detail = await request(`/api/locais-apoio/${localId}`);
  assert.equal(detail.response.status, 200);
  assert.equal(detail.body.id, localId);

  const update = await request(`/api/locais-apoio/${localId}`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ horarioFuncionamento: 'Atendimento 24 horas' }),
  });
  assert.equal(update.response.status, 200);
  assert.equal(update.body.horarioFuncionamento, 'Atendimento 24 horas');

  const deletion = await request(`/api/locais-apoio/${localId}`, {
    method: 'DELETE',
  });
  assert.equal(deletion.response.status, 204);

  const missing = await request(`/api/locais-apoio/${localId}`);
  assert.equal(missing.response.status, 404);
  assert.deepEqual(missing.body, {
    erro: 'Local de apoio não encontrado',
    status: 404,
  });
  localId = undefined;
});

test('rejeita cadastro sem campos obrigatórios', async () => {
  const result = await request('/api/locais-apoio', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ nome: 'Local incompleto fictício' }),
  });

  assert.equal(result.response.status, 400);
  assert.equal(result.body.erro, 'Dados inválidos');
});
