import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';

import express from 'express';
import { z } from 'zod';

import { AppError } from '../src/errors/AppError.js';
import { errorHandler } from '../src/middlewares/errorHandler.js';
import { notFoundHandler } from '../src/middlewares/notFoundHandler.js';
import { validateRequest } from '../src/middlewares/validateRequest.js';

const testApp = express();
const bodySchema = z.object({ nome: z.string().min(1, 'Nome é obrigatório') });

testApp.use(express.json());
testApp.post('/validar', validateRequest(bodySchema), (request, response) => {
  response.status(200).json(request.validatedBody);
});
testApp.get('/conflito', () => {
  throw new AppError('Registro duplicado', 409);
});
testApp.get('/falha-interna', () => {
  throw new Error('Detalhe interno que não pode ser exposto');
});
testApp.use(notFoundHandler);
testApp.use(errorHandler);

let server;
let baseUrl;

before(async () => {
  await new Promise((resolve) => {
    server = testApp.listen(0, '127.0.0.1', resolve);
  });

  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('retorna 400 e detalhes para dados inválidos', async () => {
  const response = await fetch(`${baseUrl}/validar`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ nome: '' }),
  });
  const body = await response.json();

  assert.equal(response.status, 400);
  assert.equal(body.erro, 'Dados inválidos');
  assert.equal(body.status, 400);
  assert.deepEqual(body.detalhes, [
    { campo: 'nome', mensagem: 'Nome é obrigatório' },
  ]);
});

test('retorna o status definido por AppError', async () => {
  const response = await fetch(`${baseUrl}/conflito`);
  const body = await response.json();

  assert.equal(response.status, 409);
  assert.deepEqual(body, { erro: 'Registro duplicado', status: 409 });
});

test('retorna 404 em rota inexistente', async () => {
  const response = await fetch(`${baseUrl}/rota-inexistente`);
  const body = await response.json();

  assert.equal(response.status, 404);
  assert.deepEqual(body, { erro: 'Rota não encontrada', status: 404 });
});

test('não expõe detalhes de erro interno', async () => {
  const response = await fetch(`${baseUrl}/falha-interna`);
  const body = await response.json();

  assert.equal(response.status, 500);
  assert.deepEqual(body, { erro: 'Erro interno do servidor', status: 500 });
  assert.equal(JSON.stringify(body).includes('Detalhe interno'), false);
  assert.equal('stack' in body, false);
});
