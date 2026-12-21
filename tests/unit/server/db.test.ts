/** @jest-environment node */
import { type AddressInfo, createServer, type Server, type Socket } from 'node:net'
import { Pool, type PoolConfig } from 'pg'

jest.mock('~/env', () => ({
  env: { DATABASE_URL: 'postgresql://user:pass@127.0.0.1:1/db', NODE_ENV: 'test' },
}))
jest.mock('@prisma/client', () => ({ PrismaClient: jest.fn() }))
jest.mock('@prisma/adapter-pg', () => ({ PrismaPg: jest.fn() }))

import { PrismaPg } from '@prisma/adapter-pg'
import '~/server/db'

const appPool = (PrismaPg as unknown as jest.Mock).mock.calls[0]?.[0] as Pool & {
  options: PoolConfig
}
const { connectionTimeoutMillis, query_timeout } = appPool.options

// Postgres wire messages: AuthenticationOk, then ReadyForQuery (idle).
const READY = Buffer.from([0x52, 0, 0, 0, 8, 0, 0, 0, 0, 0x5a, 0, 0, 0, 5, 0x49])

describe('database pool', () => {
  let server: Server | undefined
  let sockets: Socket[] = []

  const listen = async (onConnection: (socket: Socket) => void): Promise<number> => {
    const listener = createServer((socket) => {
      sockets = [...sockets, socket]
      onConnection(socket)
    })
    server = listener
    await new Promise<void>((resolve) => listener.listen(0, '127.0.0.1', resolve))
    return (listener.address() as AddressInfo).port
  }

  afterEach(() => {
    for (const socket of sockets) socket.destroy()
    sockets = []
    server?.close()
    server = undefined
  })

  // Same limits as the app, scaled down 100x so the test is quick.
  const scaledPool = (port: number) =>
    new Pool({
      host: '127.0.0.1',
      port,
      user: 'user',
      password: 'pass',
      database: 'db',
      connectionTimeoutMillis: Number(connectionTimeoutMillis) / 100,
      query_timeout: Number(query_timeout) / 100,
    })

  it('should wait at most 5s to connect and 10s for a query', () => {
    expect(connectionTimeoutMillis).toBe(5_000)
    expect(query_timeout).toBe(10_000)
  })

  it('should fail instead of hanging when the database never accepts the connection', async () => {
    const port = await listen(() => undefined)

    await expect(scaledPool(port).query('select 1')).rejects.toThrow(/timeout/i)
  })

  it('should fail and drop the connection when it goes silent', async () => {
    const port = await listen((socket) => socket.once('data', () => socket.write(READY)))
    const pool = scaledPool(port)

    await expect(pool.query('select 1')).rejects.toThrow('Query read timeout')
    expect(pool.totalCount).toBe(0)
  })
})
