import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '../src/generated/prisma/client.js';

const prisma = new PrismaClient({
  adapter: new PrismaMariaDb({
    host: process.env.DATABASE_HOST,
    port: Number(process.env.DATABASE_PORT),
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    ssl: true,
  }),
});

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@example.com',
      password_hash: await bcrypt.hash('admin123', 10),
      role: 'ADMIN',
    },
  });

  await prisma.shipment.upsert({
    where: { tracking_number: 'SHP-0001' },
    update: {},
    create: {
      tracking_number: 'SHP-0001',
      sender: 'Sample Sender',
      receiver: 'Sample Receiver',
      origin: 'Jakarta',
      destination: 'Surabaya',
      cargo_type: 'General',
      created_by: admin.id,
      histories: {
        create: { status: 'BOOKED', location: 'Jakarta', updated_by: admin.id },
      },
    },
  });

  console.log('Seed finished');
}

main().finally(() => prisma.$disconnect());