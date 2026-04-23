import { prisma } from '@/lib/prisma'
import type { CreateUserInput } from './types'

export async function createUser({ birthDate, cpfOrCns, name, phone, email, race, role, password }: CreateUserInput) {
   return prisma.user.create({
      data: {
         cpfOrCns,
         name,
         birthDate,
         phone,
         email,
         race,
         role,
         password,
      },
      select: {
         cpfOrCns: true,
         name: true,
         email: true,
         role: true,
      },
   })
}
