import { PrismaClient } from '@prisma/client'

// Use globalThis for cross-environment global caching
type GlobalWithPrisma = typeof globalThis & {
  prisma?: any
}

const globalWithPrisma = globalThis as GlobalWithPrisma

export const prisma: any = globalWithPrisma.prisma || new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalWithPrisma.prisma = prisma

export default prisma
