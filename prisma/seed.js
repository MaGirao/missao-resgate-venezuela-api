import { prisma } from '../src/config/prisma.js';

function seedId(sequence) {
  return `00000000-0000-4000-8000-${String(sequence).padStart(12, '0')}`;
}

const pessoasBase = [
  ['Ana Luz Fictícia', 24, 'Villa Aurora Fictícia', 'DESAPARECIDA'],
  ['Bruno Sol Fictício', 37, 'Puerto Esperança Fictício', 'EM_BUSCA'],
  ['Camila Río Fictícia', 19, 'Ciudad Horizonte Fictícia', 'LOCALIZADA'],
  ['Diego Monte Fictício', 52, 'Valle Sereno Fictício', 'REENCONTRADA'],
  ['Elena Paz Fictícia', 31, 'Pueblo Amanecer Fictício', 'DESAPARECIDA'],
  ['Felipe Norte Fictício', 45, 'Villa Aurora Fictícia', 'EM_BUSCA'],
  ['Gabriela Mar Fictícia', 28, 'Puerto Esperança Fictício', 'LOCALIZADA'],
  ['Hugo Campo Fictício', 63, 'Ciudad Horizonte Fictícia', 'REENCONTRADA'],
  ['Isabel Nube Fictícia', 16, 'Valle Sereno Fictício', 'DESAPARECIDA'],
  ['Javier Lago Fictício', 40, 'Pueblo Amanecer Fictício', 'EM_BUSCA'],
  ['Karina Flor Fictícia', 34, 'Villa Aurora Fictícia', 'LOCALIZADA'],
  ['Luis Camino Fictício', 57, 'Puerto Esperança Fictício', 'REENCONTRADA'],
  ['Marina Cielo Fictícia', 22, 'Ciudad Horizonte Fictícia', 'DESAPARECIDA'],
  ['Nicolás Prado Fictício', 49, 'Valle Sereno Fictício', 'EM_BUSCA'],
  ['Olivia Brisa Fictícia', 27, 'Pueblo Amanecer Fictício', 'LOCALIZADA'],
  ['Pablo Estrella Fictício', 71, 'Villa Aurora Fictícia', 'REENCONTRADA'],
  ['Renata Fuente Fictícia', 38, 'Puerto Esperança Fictício', 'DESAPARECIDA'],
  ['Samuel Bosque Fictício', 13, 'Ciudad Horizonte Fictícia', 'EM_BUSCA'],
  ['Teresa Alba Fictícia', 55, 'Valle Sereno Fictício', 'LOCALIZADA'],
  ['Víctor Puente Fictício', 43, 'Pueblo Amanecer Fictício', 'REENCONTRADA'],
];

const pessoas = pessoasBase.map(([nome, idade, cidadeOrigem, status], index) => ({
  id: seedId(index + 1),
  nome,
  idade,
  descricaoFisica: `Descrição física simulada da pessoa fictícia ${index + 1}.`,
  cidadeOrigem,
  localDesaparecimento: `Setor Comunitário Simulado ${index + 1}`,
  dataDesaparecimento: new Date(
    `2026-06-${String((index % 20) + 1).padStart(2, '0')}T12:00:00.000Z`,
  ),
  status,
  informacoesAdicionais: 'Registro exclusivamente acadêmico e fictício.',
}));

const avistamentos = Array.from({ length: 15 }, (_, index) => ({
  id: seedId(1_001 + index),
  pessoaId: pessoas[index].id,
  dataAvistamento: new Date(
    `2026-07-${String((index % 10) + 1).padStart(2, '0')}T15:30:00.000Z`,
  ),
  local: `Ponto de Avistamento Simulado ${index + 1}`,
  descricao: `Relato fictício de avistamento número ${index + 1}.`,
  nomeInformante: `Informante Fictício ${String(index + 1).padStart(2, '0')}`,
  contatoInformante: `+00 000 000 ${String(index + 1).padStart(4, '0')}`,
}));

const tiposLocal = ['Abrigo', 'Hospital', 'Centro de atendimento', 'Posto de apoio'];

const locaisApoio = Array.from({ length: 10 }, (_, index) => ({
  id: seedId(2_001 + index),
  nome: `Local de Apoio Fictício ${index + 1}`,
  tipo: tiposLocal[index % tiposLocal.length],
  endereco: `Avenida Simulada, ${100 + index} - endereço fictício`,
  cidade: pessoas[index].cidadeOrigem,
  telefone: `+00 111 000 ${String(index + 1).padStart(4, '0')}`,
  horarioFuncionamento: index % 2 === 0 ? 'Atendimento 24 horas' : '08h às 20h',
  descricao: 'Local criado exclusivamente para demonstração acadêmica.',
}));

async function upsertRecords(model, records) {
  await prisma.$transaction(
    records.map(({ id, ...data }) => model.upsert({
      where: { id },
      update: data,
      create: { id, ...data },
    })),
  );
}

try {
  await upsertRecords(prisma.pessoa, pessoas);
  await upsertRecords(prisma.avistamento, avistamentos);
  await upsertRecords(prisma.localApoio, locaisApoio);

  const [totalPessoas, totalAvistamentos, totalLocais] = await prisma.$transaction([
    prisma.pessoa.count({ where: { id: { in: pessoas.map(({ id }) => id) } } }),
    prisma.avistamento.count({
      where: { id: { in: avistamentos.map(({ id }) => id) } },
    }),
    prisma.localApoio.count({
      where: { id: { in: locaisApoio.map(({ id }) => id) } },
    }),
  ]);

  console.log('Seed concluído com dados totalmente fictícios:');
  console.log(`- Pessoas: ${totalPessoas}`);
  console.log(`- Avistamentos: ${totalAvistamentos}`);
  console.log(`- Locais de apoio: ${totalLocais}`);
} catch (error) {
  console.error('Não foi possível executar o seed.');
  console.error(`Código: ${error.code ?? 'não informado'}`);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
