import 'dotenv/config';

function getRequiredEnvironmentVariable(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`A variável de ambiente ${name} não foi configurada.`);
  }

  return value;
}

const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT) || 3000,
  get databaseUrl() {
    return getRequiredEnvironmentVariable('DATABASE_URL');
  },
};

export { env };
