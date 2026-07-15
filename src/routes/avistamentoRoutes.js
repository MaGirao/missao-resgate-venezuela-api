import { Router } from 'express';

import { avistamentoController } from '../controllers/avistamentoController.js';
import { validateRequest } from '../middlewares/validateRequest.js';
import {
  avistamentoIdParamSchema,
  createAvistamentoSchema,
  pessoaIdParamSchema,
  updateAvistamentoSchema,
} from '../validators/avistamentoValidator.js';

const avistamentoRoutes = Router();

avistamentoRoutes.post(
  '/pessoas/:pessoaId/avistamentos',
  validateRequest(pessoaIdParamSchema, 'params'),
  validateRequest(createAvistamentoSchema),
  avistamentoController.create,
);
avistamentoRoutes.get(
  '/pessoas/:pessoaId/avistamentos',
  validateRequest(pessoaIdParamSchema, 'params'),
  avistamentoController.listByPessoa,
);
avistamentoRoutes.get(
  '/avistamentos/:id',
  validateRequest(avistamentoIdParamSchema, 'params'),
  avistamentoController.findById,
);
avistamentoRoutes.put(
  '/avistamentos/:id',
  validateRequest(avistamentoIdParamSchema, 'params'),
  validateRequest(createAvistamentoSchema),
  avistamentoController.update,
);
avistamentoRoutes.patch(
  '/avistamentos/:id',
  validateRequest(avistamentoIdParamSchema, 'params'),
  validateRequest(updateAvistamentoSchema),
  avistamentoController.update,
);
avistamentoRoutes.delete(
  '/avistamentos/:id',
  validateRequest(avistamentoIdParamSchema, 'params'),
  avistamentoController.delete,
);

export { avistamentoRoutes };
