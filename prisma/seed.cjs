/* eslint-disable */
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // Create users
  const password = await bcrypt.hash('password123', 10);
  const [admin, user, seller] = await Promise.all([
    prisma.user.upsert({
      where: { email: 'admin@local' },
      update: {},
      create: { email: 'admin@local', name: 'Admin', passwordHash: password, role: 'ADMIN', adCredits: 10 }
    }),
    prisma.user.upsert({
      where: { email: 'user@local' },
      update: {},
      create: { email: 'user@local', name: 'Regular User', passwordHash: password, adCredits: 2 }
    }),
    prisma.user.upsert({
      where: { email: 'seller@local' },
      update: {},
      create: { email: 'seller@local', name: 'Demo Seller', passwordHash: password, adCredits: 3 }
    })
  ]);

  // Realistic Sri Lanka car parts ads (sample)
  const demoAds = [
    {
      title: 'Toyota Axio NZE141 Front Bumper - Genuine',
      make: 'Toyota', model: 'Axio', year: 2012,
      description: 'Used front bumper in good condition. Minor scratches, no cracks. Original paint.',
      priceLKR: 45000, location: 'Colombo 10',
      imageUrls: JSON.stringify(['https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=60'])
    },
    {
      title: 'Honda Fit GP5 Hybrid Battery Pack (Reconditioned)',
      make: 'Honda', model: 'Fit GP5', year: 2015,
      description: 'Reconditioned hybrid battery pack with 6-month warranty. Installation available.',
      priceLKR: 285000, location: 'Nugegoda',
      imageUrls: JSON.stringify(['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=60'])
    },
    {
      title: 'Suzuki Alto K10 Headlamp Pair - OEM',
      make: 'Suzuki', model: 'Alto K10', year: 2018,
      description: 'Brand new OEM headlamp pair. Fits 2014-2018 models.',
      priceLKR: 68000, location: 'Kandy',
      imageUrls: JSON.stringify(['https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1200&q=60'])
    }
  ];

  for (const ad of demoAds) {
    await prisma.ad.create({
      data: { ...ad, sellerId: seller.id, expiresAt: new Date(Date.now() + 30*24*60*60*1000) }
    });
  }

  console.log('Seed complete.');
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
