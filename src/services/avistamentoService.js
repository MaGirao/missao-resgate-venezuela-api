import { AppError } from '../errors/AppError.js';
import { avistamentoRepository } from '../repositories/avistamentoRepository.js';
import { pessoaRepository } from '../repositories/pessoaRepository.js';

async function ensurePessoaExists(pessoaId) {
  const pessoa = await pessoaRepository.findById(pessoaId);

  if (!pessoa) {
    throw new AppError('Pessoa não encontrada', 404);
  }
}

async function findAvistamentoOrFail(id) {
  const avistamento = await avistamentoRepository.findById(id);

  if (!avistamento) {
    throw new AppError('Avistamento não encontrado', 404);
  }

  return avistamento;
}

const avistamentoService = {
  async create(pessoaId, data) {
    await ensurePessoaExists(pessoaId);
    return avistamentoRepository.create(pessoaId, data);
  },

  async listByPessoa(pessoaId) {
    await ensurePessoaExists(pessoaId);
    return avistamentoRepository.findByPessoaId(pessoaId);
  },

  findById(id) {
    return findAvistamentoOrFail(id);
  },

  async update(id, data) {
    await findAvistamentoOrFail(id);
    return avistamentoRepository.update(id, data);
  },

  async delete(id) {
    await findAvistamentoOrFail(id);
    await avistamentoRepository.delete(id);
  },
};

export { avistamentoService };
