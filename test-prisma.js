import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function test() {
  try {
    console.log('Testing Prisma connection with @prisma/client...');
    const count = await prisma.waitlist.count();
    console.log('✅ Success! Waitlist entries:', count);

    // Try to create a test entry
    const testEntry = await prisma.waitlist.create({
      data: {
        email: `test-${Date.now()}@example.com`,
        classLevel: 'Tle'
      }
    });
    console.log('✅ Created test entry:', testEntry);
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

test();
