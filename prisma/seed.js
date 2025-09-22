const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'demo@abhaya.test' },
    update: {},
    create: {
      email: 'demo@abhaya.test',
      firstName: 'Demo',
      lastName: 'User',
      userType: 'tourist',
    },
  })

  await prisma.transaction.createMany({
    data: [
      { userId: user.id, type: 'earned', amount: 50, description: 'Safety check reward', status: 'completed', hash: '0xaaa' },
      { userId: user.id, type: 'spent', amount: -25, description: 'Premium feature', status: 'completed', hash: '0xbbb' },
      { userId: user.id, type: 'earned', amount: 100, description: 'Identity verification bonus', status: 'completed', hash: '0xccc' },
    ],
  })

  console.log('Seeded demo user and transactions')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
