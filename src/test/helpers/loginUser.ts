import type { FastifyInstance } from 'fastify'
import { baseUser } from './baseUser'

export async function loginUser(
   app: FastifyInstance,
   password = baseUser.password
) {
   return app.inject({
      method: 'POST',
      url: '/auth/login',
      payload: {
         cpfOrCns: baseUser.cpfOrCns,
         password,
      },
   })
}
