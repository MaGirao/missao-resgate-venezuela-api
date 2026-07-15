import { Router } from 'express';

import { pessoaController } from '../controllers/pessoaController.js';
import { validateRequest } from '../middlewares/validateRequest.js';
import {
  createPessoaSchema,
  listPessoaQuerySchema,
  pessoaIdSchema,
  updatePessoaSchema,
  updateStatusPessoaSchema,
} from '../validators/pessoaValidator.js';

const pessoaRoutes = Router();

pessoaRoutes.post(
  '/',
  validateRequest(createPessoaSchema),
  pessoaController.create,
);
pessoaRoutes.get(
  '/',
  validateRequest(listPessoaQuerySchema, 'query'),
  pessoaController.list,
);
pessoaRoutes.get(
  '/:id',
  validateRequest(pessoaIdSchema, 'params'),
  pessoaController.findById,
);
pessoaRoutes.put(
  '/:id',
  validateRequest(pessoaIdSchema, 'params'),
  validateRequest(createPessoaSchema),
  pessoaController.update,
);
pessoaRoutes.patch(
  '/:id',
  validateRequest(pessoaIdSchema, 'params'),
  validateRequest(updatePessoaSchema),
  pessoaController.update,
);
pessoaRoutes.patch(
  '/:id/status',
  validateRequest(pessoaIdSchema, 'params'),
  validateRequest(updateStatusPessoaSchema),
  pessoaController.updateStatus,
);
pessoaRoutes.delete(
  '/:id',
  validateRequest(pessoaIdSchema, 'params'),
  pessoaController.delete,
);

export { pessoaRoutes };
