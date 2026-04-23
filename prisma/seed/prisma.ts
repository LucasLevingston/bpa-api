import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
	throw new Error("DATABASE_URL is required to run seed");
}

export const prisma = new PrismaClient({
	errorFormat: "colorless",
	adapter: new PrismaPg({ connectionString: databaseUrl }),
});
