import { AppError } from '../errors/AppError.js';

const validatedPropertyBySource = {
  body: 'validatedBody',
  params: 'validatedParams',
  query: 'validatedQuery',
};

function validateRequest(schema, source = 'body') {
  const validatedProperty = validatedPropertyBySource[source];

  if (!validatedProperty) {
    throw new Error(`Fonte de validação não suportada: ${source}`);
  }

  return (request, response, next) => {
    const result = schema.safeParse(request[source]);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        campo: issue.path.join('.') || source,
        mensagem: issue.message,
      }));

      return next(new AppError('Dados inválidos', 400, errors));
    }

    request[validatedProperty] = result.data;
    return next();
  };
}

export { validateRequest };
