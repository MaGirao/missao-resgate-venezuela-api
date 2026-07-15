import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';

import { app } from '../src/app.js';
import { prisma } from '../src/config/prisma.js';

let server;
let baseUrl;
let pessoaId;
let localId;

async function getStatistics() {
  const response = await fetch(`${baseUrl}/api/estatisticas`);
  return { response, body: await response.json() };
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
  if (localId) {
    await prisma.localApoio.deleteMany({ where: { id: localId } });
  }
  await prisma.$disconnect();
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('calcula estatísticas usando os dados persistidos', async () => {
  const baseline = await getStatistics();
  assert.equal(baseline.response.status, 200);

  const pessoa = await prisma.pessoa.create({
    data: {
      nome: `Estatística Pessoa Fictícia ${Date.now()}`,
      idade: 35,
      descricaoFisica: 'Descrição inteiramente simulada para teste.',
      cidadeOrigem: 'Cidade Métrica Fictícia',
      localDesaparecimento: 'Local Estatístico Simulado',
      dataDesaparecimento: new Date('2026-06-20T12:00:00.000Z'),
      status: 'EM_BUSCA',
      avistamentos: {
        create: {
          dataAvistamento: new Date('2026-07-01T09:00:00.000Z'),
          local: 'Ponto de Teste Fictício',
          descricao: 'Avistamento simulado para testar estatísticas.',
        },
      },
    },
  });
  pessoaId = pessoa.id;

  const local = await prisma.localApoio.create({
    data: {
      nome: `Local Estatístico Fictício ${Date.now()}`,
      tipo: 'Centro de teste simulado',
      endereco: 'Rua das Métricas, 1 - endereço fictício',
      cidade: 'Cidade Métrica Fictícia',
    },
  });
  localId = local.id;

  const result = await getStatistics();
  assert.equal(result.response.status, 200);
  assert.equal(result.body.pessoas.total, baseline.body.pessoas.total + 1);
  assert.equal(
    result.body.pessoas.por_status.EM_BUSCA,
    baseline.body.pessoas.por_status.EM_BUSCA + 1,
  );
  assert.equal(
    result.body.pessoas.com_avistamentos,
    baseline.body.pessoas.com_avistamentos + 1,
  );
  assert.equal(
    result.body.avistamentos.total,
    baseline.body.avistamentos.total + 1,
  );
  assert.equal(
    result.body.locais_apoio.total,
    baseline.body.locais_apoio.total + 1,
  );
  assert.equal(Number.isNaN(Date.parse(result.body.gerado_em)), false);
});
