import { pessoaService } from '../services/pessoaService.js';

const pessoaController = {
  async create(request, response) {
    const pessoa = await pessoaService.create(request.validatedBody);
    return response.status(201).json(pessoa);
  },

  async list(request, response) {
    const result = await pessoaService.list(request.validatedQuery);
    return response.status(200).json(result);
  },

  async findById(request, response) {
    const pessoa = await pessoaService.findById(request.validatedParams.id);
    return response.status(200).json(pessoa);
  },

  async update(request, response) {
    const pessoa = await pessoaService.update(
      request.validatedParams.id,
      request.validatedBody,
    );
    return response.status(200).json(pessoa);
  },

  async updateStatus(request, response) {
    const pessoa = await pessoaService.updateStatus(
      request.validatedParams.id,
      request.validatedBody.status,
    );
    return response.status(200).json(pessoa);
  },

  async delete(request, response) {
    await pessoaService.delete(request.validatedParams.id);
    return response.status(204).send();
  },
};

export { pessoaController };
