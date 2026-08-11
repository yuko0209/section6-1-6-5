// backend/src/prisma/schema.prisma から生成したクライアント。
// Turbopack は frontend/ の外を解決できないため frontend の中に生成している。
// スキーマ変更後は backend で `npx prisma generate` を実行すること。
import { PrismaClient } from "./generated/prisma";

const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["query"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
