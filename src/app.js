import express from 'express';
import swaggerUi from 'swagger-ui-express';

import { openApiDocument } from './config/swagger.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { notFoundHandler } from './middlewares/notFoundHandler.js';
import { avistamentoRoutes } from './routes/avistamentoRoutes.js';
import { estatisticaRoutes } from './routes/estatisticaRoutes.js';
import { localApoioRoutes } from './routes/localApoioRoutes.js';
import { pessoaRoutes } from './routes/pessoaRoutes.js';

const app = express();

app.disable('x-powered-by');
app.use(express.json());

app.get('/health', (request, response) => {
  response.status(200).json({
    status: 'online',
    servico: 'Missão Resgate Venezuela API',
    timestamp: new Date().toISOString(),
  });
});

app.get('/docs.json', (request, response) => {
  response.status(200).json(openApiDocument);
});
app.use(
  '/docs',
  swaggerUi.serve,
  swaggerUi.setup(openApiDocument, {
    customSiteTitle: 'Missão Resgate Venezuela API',
  }),
);

app.use('/api/pessoas', pessoaRoutes);
app.use('/api', avistamentoRoutes);
app.use('/api/locais-apoio', localApoioRoutes);
app.use('/api/estatisticas', estatisticaRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export { app };
