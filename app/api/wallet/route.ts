import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    // Determine user id from query param or cookie. If none provided, default to 1.
    const url = new URL(request.url)
    // Request.cookies exists on NextRequest but may not be present here; fall back to parsing Cookie header
    const cookieHeader = (request as any).headers?.get?.('cookie') as string | undefined
    const parseCookies = (hdr?: string) =>
      (hdr || '')
        .split(';')
        .map((s) => s.trim())
        .filter(Boolean)
        .reduce<Record<string, string>>((acc, pair) => {
          const [k, ...v] = pair.split('=')
          acc[k] = decodeURIComponent((v || []).join('='))
          return acc
        }, {})

    const cookies = parseCookies(cookieHeader)
    const userIdParam = url.searchParams.get('userId') || cookies['user-id']
    const userId = userIdParam ? parseInt(userIdParam as string, 10) : 1

    if (isNaN(userId)) {
      return NextResponse.json({ error: 'Invalid user id' }, { status: 400 })
    }

    const user = await prisma.user.findUnique({ where: { id: userId } })

    if (!user) {
      return NextResponse.json({ balance: { ayt: 0, usd: 0 }, identityScore: null }, { status: 200 })
    }

    // Fetch transactions stored in DB for this user and compute balance
    const transactions = await prisma.transaction.findMany({ where: { userId }, orderBy: { timestamp: 'desc' }, take: 100 })

    const aytBalance = transactions.reduce((acc: number, t: any) => acc + (t.amount ?? 0), 0)

    // Use a simple conversion rate; replace with configurable rate if needed
    const usd = +(aytBalance * 0.5).toFixed(2)

    return NextResponse.json(
      {
        balance: { ayt: aytBalance, usd },
        identityScore: (user as any).identityScore ?? null,
        recentTransactions: transactions,
      },
      { status: 200 }
    )
  } catch (err) {
    console.error('GET /api/wallet error', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
