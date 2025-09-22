import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET() {
  const transactions = await prisma.transaction.findMany({ orderBy: { timestamp: 'desc' }, take: 50 })
  return NextResponse.json(transactions)
}

export async function POST(req: Request) {
  const body = (await req.json()) as any
  const tx = await prisma.transaction.create({ data: body })
  return NextResponse.json(tx)
}
