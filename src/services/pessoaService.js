import { AppError } from '../errors/AppError.js';
import { pessoaRepository } from '../repositories/pessoaRepository.js';

async function findPessoaOrFail(id) {
  const pessoa = await pessoaRepository.findById(id);

  if (!pessoa) {
    throw new AppError('Pessoa não encontrada', 404);
  }

  return pessoa;
}

const pessoaService = {
  create(data) {
    return pessoaRepository.create(data);
  },

  async list({ page, limit, nome, status, cidade, idadeMin, idadeMax }) {
    const where = {
      nome: nome ? { contains: nome, mode: 'insensitive' } : undefined,
      status,
      cidadeOrigem: cidade
        ? { contains: cidade, mode: 'insensitive' }
        : undefined,
      idade: idadeMin !== undefined || idadeMax !== undefined
        ? { gte: idadeMin, lte: idadeMax }
        : undefined,
    };

    const [totalRegistros, pessoas] = await pessoaRepository.findPaginated({
      where,
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      pagina_atual: page,
      itens_por_pagina: limit,
      total_registros: totalRegistros,
      total_paginas: Math.ceil(totalRegistros / limit),
      dados: pessoas,
    };
  },

  findById(id) {
    return findPessoaOrFail(id);
  },

  async update(id, data) {
    await findPessoaOrFail(id);
    return pessoaRepository.update(id, data);
  },

  async updateStatus(id, status) {
    await findPessoaOrFail(id);
    return pessoaRepository.update(id, { status });
  },

  async delete(id) {
    await findPessoaOrFail(id);
    await pessoaRepository.delete(id);
  },
};

export { pessoaService };
