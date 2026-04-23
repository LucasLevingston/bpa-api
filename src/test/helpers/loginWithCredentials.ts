import type { FastifyInstance } from 'fastify'

export async function loginWithCredentials(
   app: FastifyInstance,
   cpfOrCns: string,
   password: string,
) {
   return app.inject({
      method: 'POST',
      url: '/auth/login',
      payload: {
         cpfOrCns,
         password,
      },
   })
}
