import { prisma } from '@/lib/prisma'

export async function updateUserPasswordByCPF(cpfOrCns: string, password: string) {
   return prisma.user.update({
      where: { cpfOrCns },
      data: { password },
   })
}
