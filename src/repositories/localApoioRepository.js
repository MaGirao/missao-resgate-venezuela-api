import { prisma } from '../config/prisma.js';

const localApoioRepository = {
  create(data) {
    return prisma.localApoio.create({ data });
  },

  findAll(where) {
    return prisma.localApoio.findMany({
      where,
      orderBy: { nome: 'asc' },
    });
  },

  findById(id) {
    return prisma.localApoio.findUnique({ where: { id } });
  },

  update(id, data) {
    return prisma.localApoio.update({
      where: { id },
      data,
    });
  },

  delete(id) {
    return prisma.localApoio.delete({ where: { id } });
  },
};

export { localApoioRepository };
