import { Router } from 'express';

import { estatisticaController } from '../controllers/estatisticaController.js';

const estatisticaRoutes = Router();

estatisticaRoutes.get('/', estatisticaController.getGeneralStatistics);

export { estatisticaRoutes };
