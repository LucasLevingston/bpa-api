import { PrismaPg } from "@prisma/adapter-pg";
import { env } from "@/env";
import { PrismaClient } from "../../prisma/generated/prisma";

export const prisma = new PrismaClient({
   errorFormat: "colorless",
   adapter: new PrismaPg({ connectionString: env.DATABASE_URL }),
});
