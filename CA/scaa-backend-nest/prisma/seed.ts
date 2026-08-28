import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const EMAIL = process.env.SEED_ADMIN_EMAIL ?? 'admin@scaa.local';
const PASSWORD = process.env.SEED_ADMIN_PASSWORD ?? 'admin123';
const USERNAME = process.env.SEED_ADMIN_USERNAME ?? 'admin';

async function main() {
  const existing = await prisma.user.findUnique({ where: { email: EMAIL } });

  if (existing) {
    console.log(`Usuário "${EMAIL}" já existe, nada a fazer.`);
    return;
  }

  const password = await bcrypt.hash(PASSWORD, 10);

  await prisma.user.create({
    data: { username: USERNAME, email: EMAIL, password },
  });

  console.log('Usuário de teste criado:');
  console.log(`  email:    ${EMAIL}`);
  console.log(`  password: ${PASSWORD}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
