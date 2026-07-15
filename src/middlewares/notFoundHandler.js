import { AppError } from '../errors/AppError.js';

function notFoundHandler(request, response, next) {
  next(new AppError('Rota não encontrada', 404));
}

export { notFoundHandler };
