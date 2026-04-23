import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {

  console.log('Seed completed.');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    // process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });