import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
const { Pool } = pg;

// To support the latest Prisma 7 driver adapter pattern natively.
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

class User {
  static async findByEmail(email) {
    return await prisma.user.findUnique({
      where: { email }
    });
  }

  static async findById(id) {
    return await prisma.user.findUnique({
      where: { id },
      select: { id: true, email: true, name: true, createdAt: true, updatedAt: true }
    });
  }

  static async create(userData) {
    return await prisma.user.create({
      data: userData
    });
  }

  static async update(id, updateData) {
    return await prisma.user.update({
      where: { id },
      data: updateData,
      select: { id: true, email: true, name: true, updatedAt: true }
    });
  }

  static async delete(id) {
    return await prisma.user.delete({
      where: { id }
    });
  }
}

export default User;
