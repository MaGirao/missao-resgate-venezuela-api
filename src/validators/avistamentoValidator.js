import { z } from 'zod';

const dataAvistamentoSchema = z
  .string({ error: 'Data do avistamento é obrigatória' })
  .datetime({ offset: true, message: 'Data do avistamento é inválida' })
  .transform((value) => new Date(value))
  .refine((value) => value <= new Date(), {
    message: 'Data do avistamento não pode estar no futuro',
  });

const avistamentoFields = {
  dataAvistamento: dataAvistamentoSchema,
  local: z.string({ error: 'Local é obrigatório' })
    .trim()
    .min(1, 'Local é obrigatório')
    .max(200, 'Local deve possuir no máximo 200 caracteres'),
  descricao: z.string({ error: 'Descrição é obrigatória' })
    .trim()
    .min(1, 'Descrição é obrigatória'),
  nomeInformante: z.string()
    .trim()
    .min(1, 'Nome do informante não pode ser vazio')
    .max(150, 'Nome do informante deve possuir no máximo 150 caracteres')
    .nullable()
    .optional(),
  contatoInformante: z.string()
    .trim()
    .min(1, 'Contato do informante não pode ser vazio')
    .max(120, 'Contato do informante deve possuir no máximo 120 caracteres')
    .nullable()
    .optional(),
};

const createAvistamentoSchema = z.object(avistamentoFields).strict();

const updateAvistamentoSchema = z.object(avistamentoFields)
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Informe ao menos um campo para atualização',
  });

const pessoaIdParamSchema = z.object({
  pessoaId: z.uuid('Identificador de pessoa inválido'),
});

const avistamentoIdParamSchema = z.object({
  id: z.uuid('Identificador de avistamento inválido'),
});

export {
  avistamentoIdParamSchema,
  createAvistamentoSchema,
  pessoaIdParamSchema,
  updateAvistamentoSchema,
};
