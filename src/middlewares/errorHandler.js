import { ZodError } from 'zod';

import { env } from '../config/env.js';
import { AppError } from '../errors/AppError.js';

function formatZodErrors(error) {
  return error.issues.map((issue) => ({
    campo: issue.path.join('.') || 'requisição',
    mensagem: issue.message,
  }));
}

function errorHandler(error, request, response, next) {
  if (error instanceof AppError) {
    const body = {
      erro: error.message,
      status: error.statusCode,
    };

    if (error.details) {
      body.detalhes = error.details;
    }

    return response.status(error.statusCode).json(body);
  }

  if (error instanceof ZodError) {
    return response.status(400).json({
      erro: 'Dados inválidos',
      status: 400,
      detalhes: formatZodErrors(error),
    });
  }

  if (error?.type === 'entity.parse.failed') {
    return response.status(400).json({
      erro: 'JSON inválido',
      status: 400,
    });
  }

  if (env.nodeEnv !== 'production') {
    console.error(error);
  } else {
    console.error('Erro interno não tratado.');
  }

  return response.status(500).json({
    erro: 'Erro interno do servidor',
    status: 500,
  });
}

export { errorHandler };
