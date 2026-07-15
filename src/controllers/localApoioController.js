import { localApoioService } from '../services/localApoioService.js';

const localApoioController = {
  async create(request, response) {
    const local = await localApoioService.create(request.validatedBody);
    return response.status(201).json(local);
  },

  async list(request, response) {
    const locais = await localApoioService.list(request.validatedQuery);
    return response.status(200).json(locais);
  },

  async findById(request, response) {
    const local = await localApoioService.findById(request.validatedParams.id);
    return response.status(200).json(local);
  },

  async update(request, response) {
    const local = await localApoioService.update(
      request.validatedParams.id,
      request.validatedBody,
    );
    return response.status(200).json(local);
  },

  async delete(request, response) {
    await localApoioService.delete(request.validatedParams.id);
    return response.status(204).send();
  },
};

export { localApoioController };
