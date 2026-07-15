import { avistamentoService } from '../services/avistamentoService.js';

const avistamentoController = {
  async create(request, response) {
    const avistamento = await avistamentoService.create(
      request.validatedParams.pessoaId,
      request.validatedBody,
    );
    return response.status(201).json(avistamento);
  },

  async listByPessoa(request, response) {
    const avistamentos = await avistamentoService.listByPessoa(
      request.validatedParams.pessoaId,
    );
    return response.status(200).json(avistamentos);
  },

  async findById(request, response) {
    const avistamento = await avistamentoService.findById(
      request.validatedParams.id,
    );
    return response.status(200).json(avistamento);
  },

  async update(request, response) {
    const avistamento = await avistamentoService.update(
      request.validatedParams.id,
      request.validatedBody,
    );
    return response.status(200).json(avistamento);
  },

  async delete(request, response) {
    await avistamentoService.delete(request.validatedParams.id);
    return response.status(204).send();
  },
};

export { avistamentoController };
