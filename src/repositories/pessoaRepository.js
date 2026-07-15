import { prisma } from '../config/prisma.js';

const pessoaRepository = {
  create(data) {
    return prisma.pessoa.create({ data });
  },

  findPaginated({ where, skip, take }) {
    return prisma.$transaction([
      prisma.pessoa.count({ where }),
      prisma.pessoa.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
      }),
    ]);
  },

  findById(id) {
    return prisma.pessoa.findUnique({ where: { id } });
  },

  update(id, data) {
    return prisma.pessoa.update({
      where: { id },
      data,
    });
  },

  delete(id) {
    return prisma.pessoa.delete({ where: { id } });
  },
};

export { pessoaRepository };
