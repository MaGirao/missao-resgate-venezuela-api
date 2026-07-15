const idParameter = (name, description) => ({
  name,
  in: 'path',
  required: true,
  description,
  schema: { type: 'string', format: 'uuid' },
});

const jsonBody = (schema, required = true) => ({
  required,
  content: {
    'application/json': { schema: { $ref: `#/components/schemas/${schema}` } },
  },
});

const jsonResponse = (description, schema) => ({
  description,
  content: {
    'application/json': { schema: { $ref: `#/components/schemas/${schema}` } },
  },
});

const commonErrors = {
  400: jsonResponse('Dados inválidos', 'Error'),
  404: jsonResponse('Registro não encontrado', 'Error'),
  500: jsonResponse('Erro interno do servidor', 'Error'),
};

const openApiDocument = {
  openapi: '3.1.0',
  info: {
    title: 'Missão Resgate Venezuela API',
    version: '1.0.0',
    description: 'API REST acadêmica que utiliza exclusivamente dados fictícios.',
  },
  servers: [{ url: '/', description: 'Servidor atual' }],
  tags: [
    { name: 'Sistema' },
    { name: 'Pessoas' },
    { name: 'Avistamentos' },
    { name: 'Locais de apoio' },
    { name: 'Estatísticas' },
  ],
  paths: {
    '/health': {
      get: {
        tags: ['Sistema'],
        summary: 'Verificar o funcionamento da API',
        responses: {
          200: jsonResponse('API online', 'Health'),
        },
      },
    },
    '/api/pessoas': {
      get: {
        tags: ['Pessoas'],
        summary: 'Listar, paginar e filtrar pessoas',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
          { name: 'nome', in: 'query', schema: { type: 'string' } },
          { name: 'status', in: 'query', schema: { $ref: '#/components/schemas/StatusPessoa' } },
          { name: 'cidade', in: 'query', schema: { type: 'string' } },
          { name: 'idadeMin', in: 'query', schema: { type: 'integer', minimum: 0, maximum: 120 } },
          { name: 'idadeMax', in: 'query', schema: { type: 'integer', minimum: 0, maximum: 120 } },
        ],
        responses: {
          200: jsonResponse('Lista paginada', 'PessoaPaginated'),
          400: commonErrors[400],
          500: commonErrors[500],
        },
      },
      post: {
        tags: ['Pessoas'],
        summary: 'Cadastrar pessoa',
        requestBody: jsonBody('PessoaInput'),
        responses: {
          201: jsonResponse('Pessoa criada', 'Pessoa'),
          400: commonErrors[400],
          500: commonErrors[500],
        },
      },
    },
    '/api/pessoas/{id}': {
      get: {
        tags: ['Pessoas'],
        summary: 'Consultar pessoa por ID',
        parameters: [idParameter('id', 'ID da pessoa')],
        responses: {
          200: jsonResponse('Pessoa encontrada', 'Pessoa'),
          ...commonErrors,
        },
      },
      put: {
        tags: ['Pessoas'],
        summary: 'Atualizar integralmente uma pessoa',
        parameters: [idParameter('id', 'ID da pessoa')],
        requestBody: jsonBody('PessoaInput'),
        responses: {
          200: jsonResponse('Pessoa atualizada', 'Pessoa'),
          ...commonErrors,
        },
      },
      patch: {
        tags: ['Pessoas'],
        summary: 'Atualizar parcialmente uma pessoa',
        parameters: [idParameter('id', 'ID da pessoa')],
        requestBody: jsonBody('PessoaUpdate'),
        responses: {
          200: jsonResponse('Pessoa atualizada', 'Pessoa'),
          ...commonErrors,
        },
      },
      delete: {
        tags: ['Pessoas'],
        summary: 'Excluir pessoa',
        parameters: [idParameter('id', 'ID da pessoa')],
        responses: {
          204: { description: 'Pessoa excluída sem conteúdo' },
          ...commonErrors,
        },
      },
    },
    '/api/pessoas/{id}/status': {
      patch: {
        tags: ['Pessoas'],
        summary: 'Alterar o status de uma pessoa',
        parameters: [idParameter('id', 'ID da pessoa')],
        requestBody: jsonBody('StatusUpdate'),
        responses: {
          200: jsonResponse('Status atualizado', 'Pessoa'),
          ...commonErrors,
        },
      },
    },
    '/api/pessoas/{pessoaId}/avistamentos': {
      get: {
        tags: ['Avistamentos'],
        summary: 'Consultar histórico de avistamentos da pessoa',
        parameters: [idParameter('pessoaId', 'ID da pessoa')],
        responses: {
          200: {
            description: 'Histórico de avistamentos',
            content: {
              'application/json': {
                schema: { type: 'array', items: { $ref: '#/components/schemas/Avistamento' } },
              },
            },
          },
          ...commonErrors,
        },
      },
      post: {
        tags: ['Avistamentos'],
        summary: 'Registrar avistamento para uma pessoa',
        parameters: [idParameter('pessoaId', 'ID da pessoa')],
        requestBody: jsonBody('AvistamentoInput'),
        responses: {
          201: jsonResponse('Avistamento criado', 'Avistamento'),
          ...commonErrors,
        },
      },
    },
    '/api/avistamentos/{id}': {
      get: {
        tags: ['Avistamentos'],
        summary: 'Consultar avistamento por ID',
        parameters: [idParameter('id', 'ID do avistamento')],
        responses: {
          200: jsonResponse('Avistamento encontrado', 'Avistamento'),
          ...commonErrors,
        },
      },
      put: {
        tags: ['Avistamentos'],
        summary: 'Atualizar integralmente um avistamento',
        parameters: [idParameter('id', 'ID do avistamento')],
        requestBody: jsonBody('AvistamentoInput'),
        responses: {
          200: jsonResponse('Avistamento atualizado', 'Avistamento'),
          ...commonErrors,
        },
      },
      patch: {
        tags: ['Avistamentos'],
        summary: 'Atualizar parcialmente um avistamento',
        parameters: [idParameter('id', 'ID do avistamento')],
        requestBody: jsonBody('AvistamentoUpdate'),
        responses: {
          200: jsonResponse('Avistamento atualizado', 'Avistamento'),
          ...commonErrors,
        },
      },
      delete: {
        tags: ['Avistamentos'],
        summary: 'Excluir avistamento',
        parameters: [idParameter('id', 'ID do avistamento')],
        responses: {
          204: { description: 'Avistamento excluído sem conteúdo' },
          ...commonErrors,
        },
      },
    },
    '/api/locais-apoio': {
      get: {
        tags: ['Locais de apoio'],
        summary: 'Listar e filtrar locais de apoio',
        parameters: [
          { name: 'nome', in: 'query', schema: { type: 'string' } },
          { name: 'tipo', in: 'query', schema: { type: 'string' } },
          { name: 'cidade', in: 'query', schema: { type: 'string' } },
        ],
        responses: {
          200: {
            description: 'Lista de locais',
            content: {
              'application/json': {
                schema: { type: 'array', items: { $ref: '#/components/schemas/LocalApoio' } },
              },
            },
          },
          400: commonErrors[400],
          500: commonErrors[500],
        },
      },
      post: {
        tags: ['Locais de apoio'],
        summary: 'Cadastrar local de apoio',
        requestBody: jsonBody('LocalApoioInput'),
        responses: {
          201: jsonResponse('Local criado', 'LocalApoio'),
          400: commonErrors[400],
          500: commonErrors[500],
        },
      },
    },
    '/api/locais-apoio/{id}': {
      get: {
        tags: ['Locais de apoio'],
        summary: 'Consultar local por ID',
        parameters: [idParameter('id', 'ID do local')],
        responses: {
          200: jsonResponse('Local encontrado', 'LocalApoio'),
          ...commonErrors,
        },
      },
      put: {
        tags: ['Locais de apoio'],
        summary: 'Atualizar integralmente um local',
        parameters: [idParameter('id', 'ID do local')],
        requestBody: jsonBody('LocalApoioInput'),
        responses: {
          200: jsonResponse('Local atualizado', 'LocalApoio'),
          ...commonErrors,
        },
      },
      patch: {
        tags: ['Locais de apoio'],
        summary: 'Atualizar parcialmente um local',
        parameters: [idParameter('id', 'ID do local')],
        requestBody: jsonBody('LocalApoioUpdate'),
        responses: {
          200: jsonResponse('Local atualizado', 'LocalApoio'),
          ...commonErrors,
        },
      },
      delete: {
        tags: ['Locais de apoio'],
        summary: 'Excluir local de apoio',
        parameters: [idParameter('id', 'ID do local')],
        responses: {
          204: { description: 'Local excluído sem conteúdo' },
          ...commonErrors,
        },
      },
    },
    '/api/estatisticas': {
      get: {
        tags: ['Estatísticas'],
        summary: 'Consultar estatísticas gerais',
        responses: {
          200: jsonResponse('Estatísticas calculadas', 'Estatisticas'),
          500: commonErrors[500],
        },
      },
    },
  },
  components: {
    schemas: {
      StatusPessoa: {
        type: 'string',
        enum: ['DESAPARECIDA', 'EM_BUSCA', 'LOCALIZADA', 'REENCONTRADA'],
      },
      PessoaInput: {
        type: 'object',
        additionalProperties: false,
        required: ['nome', 'idade', 'descricaoFisica', 'cidadeOrigem', 'localDesaparecimento', 'dataDesaparecimento'],
        properties: {
          nome: { type: 'string', maxLength: 150 },
          idade: { type: 'integer', minimum: 0, maximum: 120 },
          descricaoFisica: { type: 'string' },
          cidadeOrigem: { type: 'string', maxLength: 120 },
          localDesaparecimento: { type: 'string', maxLength: 200 },
          dataDesaparecimento: { type: 'string', format: 'date-time' },
          status: { $ref: '#/components/schemas/StatusPessoa' },
          informacoesAdicionais: { type: ['string', 'null'] },
        },
      },
      PessoaUpdate: {
        type: 'object',
        additionalProperties: false,
        minProperties: 1,
        properties: {
          nome: { type: 'string', maxLength: 150 },
          idade: { type: 'integer', minimum: 0, maximum: 120 },
          descricaoFisica: { type: 'string' },
          cidadeOrigem: { type: 'string', maxLength: 120 },
          localDesaparecimento: { type: 'string', maxLength: 200 },
          dataDesaparecimento: { type: 'string', format: 'date-time' },
          status: { $ref: '#/components/schemas/StatusPessoa' },
          informacoesAdicionais: { type: ['string', 'null'] },
        },
      },
      Pessoa: {
        allOf: [
          { $ref: '#/components/schemas/PessoaInput' },
          {
            type: 'object',
            required: ['id', 'status', 'createdAt', 'updatedAt'],
            properties: {
              id: { type: 'string', format: 'uuid' },
              status: { $ref: '#/components/schemas/StatusPessoa' },
              createdAt: { type: 'string', format: 'date-time' },
              updatedAt: { type: 'string', format: 'date-time' },
            },
          },
        ],
      },
      PessoaPaginated: {
        type: 'object',
        required: ['pagina_atual', 'itens_por_pagina', 'total_registros', 'total_paginas', 'dados'],
        properties: {
          pagina_atual: { type: 'integer' },
          itens_por_pagina: { type: 'integer' },
          total_registros: { type: 'integer' },
          total_paginas: { type: 'integer' },
          dados: { type: 'array', items: { $ref: '#/components/schemas/Pessoa' } },
        },
      },
      StatusUpdate: {
        type: 'object',
        additionalProperties: false,
        required: ['status'],
        properties: { status: { $ref: '#/components/schemas/StatusPessoa' } },
      },
      AvistamentoInput: {
        type: 'object',
        additionalProperties: false,
        required: ['dataAvistamento', 'local', 'descricao'],
        properties: {
          dataAvistamento: { type: 'string', format: 'date-time' },
          local: { type: 'string', maxLength: 200 },
          descricao: { type: 'string' },
          nomeInformante: { type: ['string', 'null'], maxLength: 150 },
          contatoInformante: { type: ['string', 'null'], maxLength: 120 },
        },
      },
      AvistamentoUpdate: {
        type: 'object',
        additionalProperties: false,
        minProperties: 1,
        properties: {
          dataAvistamento: { type: 'string', format: 'date-time' },
          local: { type: 'string', maxLength: 200 },
          descricao: { type: 'string' },
          nomeInformante: { type: ['string', 'null'], maxLength: 150 },
          contatoInformante: { type: ['string', 'null'], maxLength: 120 },
        },
      },
      Avistamento: {
        allOf: [
          { $ref: '#/components/schemas/AvistamentoInput' },
          {
            type: 'object',
            required: ['id', 'pessoaId', 'createdAt', 'updatedAt'],
            properties: {
              id: { type: 'string', format: 'uuid' },
              pessoaId: { type: 'string', format: 'uuid' },
              createdAt: { type: 'string', format: 'date-time' },
              updatedAt: { type: 'string', format: 'date-time' },
            },
          },
        ],
      },
      LocalApoioInput: {
        type: 'object',
        additionalProperties: false,
        required: ['nome', 'tipo', 'endereco', 'cidade'],
        properties: {
          nome: { type: 'string', maxLength: 150 },
          tipo: { type: 'string', maxLength: 80 },
          endereco: { type: 'string', maxLength: 200 },
          cidade: { type: 'string', maxLength: 120 },
          telefone: { type: ['string', 'null'], maxLength: 40 },
          horarioFuncionamento: { type: ['string', 'null'], maxLength: 120 },
          descricao: { type: ['string', 'null'] },
        },
      },
      LocalApoioUpdate: {
        type: 'object',
        additionalProperties: false,
        minProperties: 1,
        properties: {
          nome: { type: 'string', maxLength: 150 },
          tipo: { type: 'string', maxLength: 80 },
          endereco: { type: 'string', maxLength: 200 },
          cidade: { type: 'string', maxLength: 120 },
          telefone: { type: ['string', 'null'], maxLength: 40 },
          horarioFuncionamento: { type: ['string', 'null'], maxLength: 120 },
          descricao: { type: ['string', 'null'] },
        },
      },
      LocalApoio: {
        allOf: [
          { $ref: '#/components/schemas/LocalApoioInput' },
          {
            type: 'object',
            required: ['id', 'createdAt', 'updatedAt'],
            properties: {
              id: { type: 'string', format: 'uuid' },
              createdAt: { type: 'string', format: 'date-time' },
              updatedAt: { type: 'string', format: 'date-time' },
            },
          },
        ],
      },
      Estatisticas: {
        type: 'object',
        required: ['pessoas', 'avistamentos', 'locais_apoio', 'gerado_em'],
        properties: {
          pessoas: {
            type: 'object',
            properties: {
              total: { type: 'integer' },
              por_status: {
                type: 'object',
                additionalProperties: { type: 'integer' },
              },
              com_avistamentos: { type: 'integer' },
              sem_avistamentos: { type: 'integer' },
            },
          },
          avistamentos: {
            type: 'object',
            properties: { total: { type: 'integer' } },
          },
          locais_apoio: {
            type: 'object',
            properties: { total: { type: 'integer' } },
          },
          gerado_em: { type: 'string', format: 'date-time' },
        },
      },
      Health: {
        type: 'object',
        properties: {
          status: { type: 'string', example: 'online' },
          servico: { type: 'string' },
          timestamp: { type: 'string', format: 'date-time' },
        },
      },
      Error: {
        type: 'object',
        required: ['erro', 'status'],
        properties: {
          erro: { type: 'string' },
          status: { type: 'integer' },
          detalhes: { type: 'array', items: { type: 'object' } },
        },
      },
    },
  },
};

export { openApiDocument };
