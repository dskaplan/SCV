import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@prisma/client'
import { Pool } from 'pg'

import { env } from '~/env'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Use DIRECT_URL for connection pooling if available, otherwise fall back to DATABASE_URL
const connectionString = env.DIRECT_URL ?? env.DATABASE_URL
// A frozen Vercel instance can wake up holding dead connections; without limits, queries on them hang.
const pool = new Pool({
  connectionString,
  connectionTimeoutMillis: 5_000,
  query_timeout: 10_000,
})
const adapter = new PrismaPg(pool)

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  })

if (env.NODE_ENV !== 'production') globalForPrisma.prisma = db
