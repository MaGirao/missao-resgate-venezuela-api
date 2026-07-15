import { z } from 'zod';

const localApoioFields = {
  nome: z.string({ error: 'Nome é obrigatório' })
    .trim()
    .min(1, 'Nome é obrigatório')
    .max(150, 'Nome deve possuir no máximo 150 caracteres'),
  tipo: z.string({ error: 'Tipo é obrigatório' })
    .trim()
    .min(1, 'Tipo é obrigatório')
    .max(80, 'Tipo deve possuir no máximo 80 caracteres'),
  endereco: z.string({ error: 'Endereço é obrigatório' })
    .trim()
    .min(1, 'Endereço é obrigatório')
    .max(200, 'Endereço deve possuir no máximo 200 caracteres'),
  cidade: z.string({ error: 'Cidade é obrigatória' })
    .trim()
    .min(1, 'Cidade é obrigatória')
    .max(120, 'Cidade deve possuir no máximo 120 caracteres'),
  telefone: z.string()
    .trim()
    .min(1, 'Telefone não pode ser vazio')
    .max(40, 'Telefone deve possuir no máximo 40 caracteres')
    .nullable()
    .optional(),
  horarioFuncionamento: z.string()
    .trim()
    .min(1, 'Horário de funcionamento não pode ser vazio')
    .max(120, 'Horário deve possuir no máximo 120 caracteres')
    .nullable()
    .optional(),
  descricao: z.string()
    .trim()
    .min(1, 'Descrição não pode ser vazia')
    .nullable()
    .optional(),
};

const createLocalApoioSchema = z.object(localApoioFields).strict();

const updateLocalApoioSchema = z.object(localApoioFields)
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Informe ao menos um campo para atualização',
  });

const localApoioIdSchema = z.object({
  id: z.uuid('Identificador de local de apoio inválido'),
});

const listLocalApoioQuerySchema = z.object({
  nome: z.string().trim().min(1).max(150).optional(),
  tipo: z.string().trim().min(1).max(80).optional(),
  cidade: z.string().trim().min(1).max(120).optional(),
}).strict();

export {
  createLocalApoioSchema,
  listLocalApoioQuerySchema,
  localApoioIdSchema,
  updateLocalApoioSchema,
};
