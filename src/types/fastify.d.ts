import 'fastify'
import type { UserRoleEnum } from '../../prisma/generated/prisma'

declare module '@fastify/jwt' {
   interface FastifyJWT {
      payload: {
         role: UserRoleEnum
      }
      user: {
         sub: string
         role: UserRoleEnum
      }
   }
}