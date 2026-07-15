import { prisma } from '../config/prisma.js';

const avistamentoRepository = {
  create(pessoaId, data) {
    return prisma.avistamento.create({
      data: { ...data, pessoaId },
    });
  },

  findByPessoaId(pessoaId) {
    return prisma.avistamento.findMany({
      where: { pessoaId },
      orderBy: { dataAvistamento: 'desc' },
    });
  },

  findById(id) {
    return prisma.avistamento.findUnique({ where: { id } });
  },

  update(id, data) {
    return prisma.avistamento.update({
      where: { id },
      data,
    });
  },

  delete(id) {
    return prisma.avistamento.delete({ where: { id } });
  },
};

export { avistamentoRepository };
