import { Router } from 'express';

import { localApoioController } from '../controllers/localApoioController.js';
import { validateRequest } from '../middlewares/validateRequest.js';
import {
  createLocalApoioSchema,
  listLocalApoioQuerySchema,
  localApoioIdSchema,
  updateLocalApoioSchema,
} from '../validators/localApoioValidator.js';

const localApoioRoutes = Router();

localApoioRoutes.post(
  '/',
  validateRequest(createLocalApoioSchema),
  localApoioController.create,
);
localApoioRoutes.get(
  '/',
  validateRequest(listLocalApoioQuerySchema, 'query'),
  localApoioController.list,
);
localApoioRoutes.get(
  '/:id',
  validateRequest(localApoioIdSchema, 'params'),
  localApoioController.findById,
);
localApoioRoutes.put(
  '/:id',
  validateRequest(localApoioIdSchema, 'params'),
  validateRequest(createLocalApoioSchema),
  localApoioController.update,
);
localApoioRoutes.patch(
  '/:id',
  validateRequest(localApoioIdSchema, 'params'),
  validateRequest(updateLocalApoioSchema),
  localApoioController.update,
);
localApoioRoutes.delete(
  '/:id',
  validateRequest(localApoioIdSchema, 'params'),
  localApoioController.delete,
);

export { localApoioRoutes };
