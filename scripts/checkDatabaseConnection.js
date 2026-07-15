import { prisma } from '../src/config/prisma.js';

try {
  const result = await prisma.$queryRaw`SELECT 1 AS conexao`;

  if (result[0]?.conexao !== 1) {
    throw new Error('O banco retornou um resultado inesperado.');
  }

  console.log('Conexão com o banco realizada com sucesso.');
} catch (error) {
  console.error('Não foi possível conectar ao banco de dados.');
  console.error(`Código: ${error.code ?? 'não informado'}`);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
