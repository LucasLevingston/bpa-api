import { prisma } from '@/lib/prisma'

export async function getUserProfileByCPF(cpfOrCns: string) {
   return prisma.user.findUnique({
      where: { cpfOrCns },
      select: {
         cpfOrCns: true,
         name: true,
         email: true,
         role: true,
         race: true,
         phone: true,
      },
   })
}
