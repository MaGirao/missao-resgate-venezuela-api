import { z } from 'zod';

const statusPessoaSchema = z.enum([
  'DESAPARECIDA',
  'EM_BUSCA',
  'LOCALIZADA',
  'REENCONTRADA',
], {
  error: 'Status inválido',
});

const dataDesaparecimentoSchema = z
  .string({ error: 'Data de desaparecimento é obrigatória' })
  .datetime({ offset: true, message: 'Data de desaparecimento inválida' })
  .transform((value) => new Date(value))
  .refine((value) => value <= new Date(), {
    message: 'Data de desaparecimento não pode estar no futuro',
  });

const pessoaFields = {
  nome: z.string({ error: 'Nome é obrigatório' })
    .trim()
    .min(1, 'Nome é obrigatório')
    .max(150, 'Nome deve possuir no máximo 150 caracteres'),
  idade: z.number({ error: 'Idade deve ser um número' })
    .int('Idade deve ser um número inteiro')
    .min(0, 'Idade não pode ser negativa')
    .max(120, 'Idade não pode ser maior que 120'),
  descricaoFisica: z.string({ error: 'Descrição física é obrigatória' })
    .trim()
    .min(1, 'Descrição física é obrigatória'),
  cidadeOrigem: z.string({ error: 'Cidade de origem é obrigatória' })
    .trim()
    .min(1, 'Cidade de origem é obrigatória')
    .max(120, 'Cidade de origem deve possuir no máximo 120 caracteres'),
  localDesaparecimento: z.string({ error: 'Local de desaparecimento é obrigatório' })
    .trim()
    .min(1, 'Local de desaparecimento é obrigatório')
    .max(200, 'Local de desaparecimento deve possuir no máximo 200 caracteres'),
  dataDesaparecimento: dataDesaparecimentoSchema,
  status: statusPessoaSchema.optional(),
  informacoesAdicionais: z.string()
    .trim()
    .min(1, 'Informações adicionais não podem ser vazias')
    .nullable()
    .optional(),
};

const createPessoaSchema = z.object(pessoaFields).strict();

const updatePessoaSchema = z.object(pessoaFields)
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Informe ao menos um campo para atualização',
  });

const updateStatusPessoaSchema = z.object({
  status: statusPessoaSchema,
}).strict();

const pessoaIdSchema = z.object({
  id: z.uuid('Identificador de pessoa inválido'),
});

function integerQuery(defaultValue, maximum) {
  return z.preprocess(
    (value) => (value === undefined || value === '' ? defaultValue : value),
    z.coerce.number()
      .int('O valor deve ser um número inteiro')
      .min(1, 'O valor deve ser maior ou igual a 1')
      .max(maximum, `O valor deve ser menor ou igual a ${maximum}`),
  );
}

const optionalAgeQuery = z.preprocess(
  (value) => (value === undefined || value === '' ? undefined : value),
  z.coerce.number()
    .int('Idade deve ser um número inteiro')
    .min(0, 'Idade não pode ser negativa')
    .max(120, 'Idade não pode ser maior que 120')
    .optional(),
);

const listPessoaQuerySchema = z.object({
  page: integerQuery(1, 1_000_000),
  limit: integerQuery(10, 100),
  nome: z.string().trim().min(1).max(150).optional(),
  status: statusPessoaSchema.optional(),
  cidade: z.string().trim().min(1).max(120).optional(),
  idadeMin: optionalAgeQuery,
  idadeMax: optionalAgeQuery,
}).strict().refine(
  ({ idadeMin, idadeMax }) => (
    idadeMin === undefined
    || idadeMax === undefined
    || idadeMin <= idadeMax
  ),
  {
    message: 'Idade mínima não pode ser maior que a idade máxima',
    path: ['idadeMax'],
  },
);

export {
  createPessoaSchema,
  listPessoaQuerySchema,
  pessoaIdSchema,
  updatePessoaSchema,
  updateStatusPessoaSchema,
};
