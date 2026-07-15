import { PrismaNeon } from '@prisma/adapter-neon';
import { PrismaClient } from '@prisma/client';

import { env } from './env.js';

const adapter = new PrismaNeon({ connectionString: env.databaseUrl });

const prisma = new PrismaClient({
  adapter,
  log: env.nodeEnv === 'development' ? ['warn', 'error'] : ['error'],
});

export { prisma };
