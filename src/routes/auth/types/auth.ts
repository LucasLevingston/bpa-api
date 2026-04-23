import type { Race, UserRoleEnum } from '../../../../prisma/generated/prisma'

export type RegisterBody = {
   cpfOrCns: string
   name: string
   birthDate: Date
   phone?: string
   email?: string
   race: Race
   role: UserRoleEnum
   password: string
}

export type LoginBody = {
   cpfOrCns: string
   password: string
}

export type ErrorResponse = {
   error: string
   message: string
}

export type AuthUserResponse = {
   cpfOrCns: string
   name: string
   email: string | null
   role: UserRoleEnum
}

export type AuthSessionResponse = {
   token: string
   user: AuthUserResponse
}

export type ProfileUserResponse = {
   cpfOrCns: string
   name: string
   email: string | null
   role: UserRoleEnum
   race: Race
   phone: string | null
}
