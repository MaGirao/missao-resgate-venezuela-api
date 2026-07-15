import { AppError } from '../errors/AppError.js';
import { localApoioRepository } from '../repositories/localApoioRepository.js';

async function findLocalApoioOrFail(id) {
  const localApoio = await localApoioRepository.findById(id);

  if (!localApoio) {
    throw new AppError('Local de apoio não encontrado', 404);
  }

  return localApoio;
}

const localApoioService = {
  create(data) {
    return localApoioRepository.create(data);
  },

  list({ nome, tipo, cidade }) {
    const where = {
      nome: nome ? { contains: nome, mode: 'insensitive' } : undefined,
      tipo: tipo ? { contains: tipo, mode: 'insensitive' } : undefined,
      cidade: cidade ? { contains: cidade, mode: 'insensitive' } : undefined,
    };

    return localApoioRepository.findAll(where);
  },

  findById(id) {
    return findLocalApoioOrFail(id);
  },

  async update(id, data) {
    await findLocalApoioOrFail(id);
    return localApoioRepository.update(id, data);
  },

  async delete(id) {
    await findLocalApoioOrFail(id);
    await localApoioRepository.delete(id);
  },
};

export { localApoioService };
