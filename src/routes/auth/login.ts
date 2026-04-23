import type { FastifyInstance } from 'fastify'
import { verifyPassword } from '@/lib/verifyPassword'
import {
   authSessionResponseSchema,
   loginBodySchema,
   unauthorizedResponseSchema,
} from '@/routes/auth/schemas'
import type { LoginBody } from '@/routes/auth/types'
import { getUserWithPasswordByCPF } from '@/services/user'

export async function loginRoute(app: FastifyInstance) {
   app.post(
      '/login',
      {
         schema: {
            tags: ['Auth'],
            body: loginBodySchema,
            response: {
               200: authSessionResponseSchema,
               401: unauthorizedResponseSchema,
            },
         },
      },
      async (request, reply) => {
         const { cpfOrCns, password } =
            loginBodySchema.parse(request.body) as LoginBody

         const user = await getUserWithPasswordByCPF(cpfOrCns)

         if (!user) {
            return reply.status(401).send({
               error: 'Unauthorized',
               message: 'Invalid credentials',
            })
         }

         const passwordMatches = await verifyPassword(password, user.password)

         if (!passwordMatches) {
            return reply.status(401).send({
               error: 'Unauthorized',
               message: 'Invalid credentials',
            })
         }

         const token = await reply.jwtSign(
            { role: user.role },
            { sub: user.cpfOrCns, expiresIn: '1d' }
         )

         return reply.send({
            token,
            user: {
               cpfOrCns: user.cpfOrCns,
               name: user.name,
               email: user.email,
               role: user.role,
            },
         })
      }
   )
}
