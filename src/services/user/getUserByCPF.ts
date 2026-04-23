import { prisma } from '@/lib/prisma'

export async function getUserByCPF(cpfOrCns: string) {
   return prisma.user.findUnique({
      where: { cpfOrCns },
   })
}
