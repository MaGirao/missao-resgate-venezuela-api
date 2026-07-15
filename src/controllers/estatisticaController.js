import { estatisticaService } from '../services/estatisticaService.js';

const estatisticaController = {
  async getGeneralStatistics(request, response) {
    const statistics = await estatisticaService.getGeneralStatistics();
    return response.status(200).json(statistics);
  },
};

export { estatisticaController };
