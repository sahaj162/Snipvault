import { PrismaClient } from "@prisma/client";

// A single shared client for the whole process — Prisma manages its own
// connection pool internally, so routes just import { prisma } from here.
export const prisma = new PrismaClient();
