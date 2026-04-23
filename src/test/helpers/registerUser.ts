import type { FastifyInstance } from 'fastify'
import { baseUser } from './baseUser'

export async function registerUser(
   app: FastifyInstance,
   overrides: Partial<typeof baseUser> = {}
) {
   const payload = { ...baseUser, ...overrides }

   return app.inject({
      method: 'POST',
      url: '/auth/register',
      payload,
   })
}
