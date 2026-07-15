# Missão Resgate Venezuela API

API REST acadêmica para centralizar dados fictícios sobre pessoas desaparecidas, possíveis avistamentos e locais de apoio após um desastre natural.

> Todos os nomes, endereços, telefones, descrições e demais dados deste projeto são inteiramente fictícios. O sistema não deve ser utilizado como cadastro real de vítimas.

## Tecnologias

- Node.js e JavaScript com ES Modules
- Express
- PostgreSQL no Neon
- Prisma ORM
- Zod
- Swagger/OpenAPI
- Postman
- Render para publicação

## Requisitos

- Node.js 20 ou superior
- pnpm
- Banco PostgreSQL no Neon

## Instalação

```bash
pnpm install
```

Copie `.env.example` para `.env` e configure:

```env
DATABASE_URL="postgresql://usuario:senha@host/banco?sslmode=require"
PORT=3000
NODE_ENV=development
```

O arquivo `.env` contém credenciais e não deve ser enviado ao GitHub.

## Banco de dados

Gerar o Prisma Client:

```bash
pnpm prisma:generate
```

Aplicar as migrations:

```bash
pnpm prisma:migrate
```

Inserir os dados acadêmicos fictícios:

```bash
pnpm db:seed
```

O seed garante pelo menos 20 pessoas, 15 avistamentos e 10 locais de apoio sem duplicá-los em novas execuções.

## Execução

Desenvolvimento:

```bash
pnpm dev
```

Produção:

```bash
pnpm start
```

A API local ficará disponível em `http://localhost:3000`.

## Publicação no Render

O arquivo `render.yaml` configura um Web Service chamado `missao-resgate-venezuela-api`.

No Render:

1. Conecte o repositório público do GitHub.
2. Crie o serviço usando **Blueprint** e selecione o `render.yaml`.
3. Informe `DATABASE_URL` no painel do Render usando a connection string do Neon.
4. Não envie o arquivo `.env` ao repositório.
5. Após o deploy, confirme `/health` e `/docs` na URL pública.

O build instala as dependências, gera o Prisma Client e aplica migrations pendentes com `prisma migrate deploy`. O Render fornece `PORT` automaticamente.

## Documentação

- Swagger UI: `http://localhost:3000/docs`
- OpenAPI em JSON: `http://localhost:3000/docs.json`
- Verificação do servidor: `http://localhost:3000/health`

O Swagger informa parâmetros, corpos das requisições, respostas e códigos HTTP de todas as rotas.

## Principais rotas

### Pessoas

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/pessoas` | Cadastrar pessoa |
| GET | `/api/pessoas` | Listar, paginar e filtrar |
| GET | `/api/pessoas/:id` | Consultar por ID |
| PUT | `/api/pessoas/:id` | Atualizar integralmente |
| PATCH | `/api/pessoas/:id` | Atualizar parcialmente |
| PATCH | `/api/pessoas/:id/status` | Alterar status |
| DELETE | `/api/pessoas/:id` | Excluir pessoa |

A listagem aceita `page`, `limit`, `nome`, `status`, `cidade`, `idadeMin` e `idadeMax`.

### Avistamentos

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/pessoas/:pessoaId/avistamentos` | Registrar avistamento |
| GET | `/api/pessoas/:pessoaId/avistamentos` | Consultar histórico |
| GET | `/api/avistamentos/:id` | Consultar por ID |
| PUT | `/api/avistamentos/:id` | Atualizar integralmente |
| PATCH | `/api/avistamentos/:id` | Atualizar parcialmente |
| DELETE | `/api/avistamentos/:id` | Excluir avistamento |

### Locais de apoio

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/locais-apoio` | Cadastrar local |
| GET | `/api/locais-apoio` | Listar e filtrar |
| GET | `/api/locais-apoio/:id` | Consultar por ID |
| PUT | `/api/locais-apoio/:id` | Atualizar integralmente |
| PATCH | `/api/locais-apoio/:id` | Atualizar parcialmente |
| DELETE | `/api/locais-apoio/:id` | Excluir local |

### Estatísticas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/estatisticas` | Consultar estatísticas gerais |

## Testes

### Postman

Importe o arquivo `postman/missao-resgate-venezuela.postman_collection.json` no Postman. Inicie a API com `pnpm dev` e execute a coleção na ordem apresentada. A variável `baseUrl` usa `http://localhost:3000` por padrão.

A coleção salva os IDs automaticamente e remove ao final apenas os registros fictícios criados por ela.

### Testes automatizados

Testes básicos:

```bash
pnpm test
```

Testes de integração com o Neon:

```bash
pnpm test:integration
pnpm test:avistamentos
pnpm test:locais
pnpm test:estatisticas
```

Os testes de integração usam registros fictícios e removem seus dados temporários ao final.

## Arquitetura

```text
src/
├── config/
├── controllers/
├── errors/
├── middlewares/
├── repositories/
├── routes/
├── services/
├── validators/
├── app.js
└── server.js
```

Fluxo principal:

```text
Route → Validator/Middleware → Controller → Service → Repository → Prisma → PostgreSQL
```

## Respostas e erros

A API utiliza JSON e os códigos HTTP `200`, `201`, `204`, `400`, `404`, `409` e `500`. Erros inesperados não expõem credenciais, caminhos internos ou stack traces na resposta.

## Autor

Marcelo Girão do Amaral
