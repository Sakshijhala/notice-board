import { PrismaClient } from "@prisma/client";

// Prevents exhausting the DB connection limit by re-creating the
// PrismaClient on every hot reload in development.
const globalForPrisma = global;

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
