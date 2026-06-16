// Change this import path from '@prisma/client' to your local folder
import { PrismaClient } from "../prisma/generated/client";

const globalForPrisma = globalThis;

export const db = globalForPrisma.prisma || new PrismaClient({
  accelerateUrl: process.env.DATABASE_URL,
});

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;