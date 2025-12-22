import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create test user
  const hashedPassword = await bcrypt.hash('Test123!@#', 10);
  
  const testUser = await prisma.user.upsert({
    where: { email: 'test@pulseguard.app' },
    update: {},
    create: {
      email: 'test@pulseguard.app',
      passwordHash: hashedPassword,
      firstName: 'Test',
      lastName: 'User',
      emailVerified: true,
      timezone: 'America/New_York',
      language: 'en',
      subscriptionTier: 'pro',
      subscriptionStatus: 'active',
    },
  });

  console.log('✅ Created test user:', testUser.email);

  // Create sample monitor for test user
  const monitor = await prisma.monitor.create({
    data: {
      userId: testUser.id,
      name: 'Sample Monitor - GitHub Status',
      url: 'https://www.githubstatus.com/',
      selectorType: 'css',
      selectorValue: '.component-status',
      checkInterval: 300, // 5 minutes
      status: 'active',
      useProxy: false,
    },
  });

  console.log('✅ Created sample monitor:', monitor.name);

  console.log('🎉 Seeding completed!');
}

main()
  .catch(e => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

