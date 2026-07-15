import { prisma } from '../config/prisma.js';

const estatisticaRepository = {
  getGeneralStatistics() {
    return prisma.$transaction([
      prisma.pessoa.count(),
      prisma.pessoa.groupBy({
        by: ['status'],
        _count: { _all: true },
      }),
      prisma.pessoa.count({
        where: { avistamentos: { some: {} } },
      }),
      prisma.avistamento.count(),
      prisma.localApoio.count(),
    ]);
  },
};

export { estatisticaRepository };
