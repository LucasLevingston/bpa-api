import type { PrismaClient } from '../../../prisma/generated/prisma'

export async function clearDatabase(prisma: PrismaClient) {
   await prisma.procedure.deleteMany()
   await prisma.employment.deleteMany()
   await prisma.user.deleteMany()
   await prisma.establishment.deleteMany()
   await prisma.healthDepartment.deleteMany()
   await prisma.address.deleteMany()
}
