-- CreateEnum
CREATE TYPE "StatusPessoa" AS ENUM ('DESAPARECIDA', 'EM_BUSCA', 'LOCALIZADA', 'REENCONTRADA');

-- CreateTable
CREATE TABLE "Pessoa" (
    "id" UUID NOT NULL,
    "nome" VARCHAR(150) NOT NULL,
    "idade" INTEGER NOT NULL,
    "descricaoFisica" TEXT NOT NULL,
    "cidadeOrigem" VARCHAR(120) NOT NULL,
    "localDesaparecimento" VARCHAR(200) NOT NULL,
    "dataDesaparecimento" TIMESTAMPTZ(3) NOT NULL,
    "status" "StatusPessoa" NOT NULL DEFAULT 'DESAPARECIDA',
    "informacoesAdicionais" TEXT,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "Pessoa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Avistamento" (
    "id" UUID NOT NULL,
    "pessoaId" UUID NOT NULL,
    "dataAvistamento" TIMESTAMPTZ(3) NOT NULL,
    "local" VARCHAR(200) NOT NULL,
    "descricao" TEXT NOT NULL,
    "nomeInformante" VARCHAR(150),
    "contatoInformante" VARCHAR(120),
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "Avistamento_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LocalApoio" (
    "id" UUID NOT NULL,
    "nome" VARCHAR(150) NOT NULL,
    "tipo" VARCHAR(80) NOT NULL,
    "endereco" VARCHAR(200) NOT NULL,
    "cidade" VARCHAR(120) NOT NULL,
    "telefone" VARCHAR(40),
    "horarioFuncionamento" VARCHAR(120),
    "descricao" TEXT,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "LocalApoio_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Pessoa_nome_idx" ON "Pessoa"("nome");

-- CreateIndex
CREATE INDEX "Pessoa_status_idx" ON "Pessoa"("status");

-- CreateIndex
CREATE INDEX "Pessoa_cidadeOrigem_idx" ON "Pessoa"("cidadeOrigem");

-- CreateIndex
CREATE INDEX "Avistamento_pessoaId_idx" ON "Avistamento"("pessoaId");

-- CreateIndex
CREATE INDEX "Avistamento_dataAvistamento_idx" ON "Avistamento"("dataAvistamento");

-- CreateIndex
CREATE INDEX "LocalApoio_nome_idx" ON "LocalApoio"("nome");

-- CreateIndex
CREATE INDEX "LocalApoio_tipo_idx" ON "LocalApoio"("tipo");

-- CreateIndex
CREATE INDEX "LocalApoio_cidade_idx" ON "LocalApoio"("cidade");

-- AddForeignKey
ALTER TABLE "Avistamento" ADD CONSTRAINT "Avistamento_pessoaId_fkey" FOREIGN KEY ("pessoaId") REFERENCES "Pessoa"("id") ON DELETE CASCADE ON UPDATE CASCADE;
