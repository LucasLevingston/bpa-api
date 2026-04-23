import type { Race, UserRoleEnum } from '../../../prisma/generated/prisma'

export type CreateUserInput = {
   cpfOrCns: string
   name: string
   birthDate: Date
   phone?: string
   email?: string
   race: Race
   role: UserRoleEnum
   password: string
}
