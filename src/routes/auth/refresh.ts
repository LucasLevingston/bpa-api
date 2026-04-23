import type { FastifyInstance } from 'fastify'
import { z } from 'zod'

const refreshResponseSchema = z.object({
   token: z.string(),
})

export async function refreshRoute(app: FastifyInstance) {
   app.post(
      '/refresh',
      {
         schema: {
            tags: ['Auth'],
            security: [{ bearerAuth: [] }],
            response: {
               200: refreshResponseSchema,
            },
         },
      },
      async (request) => {
         await request.jwtVerify()

         const token = await request.server.jwt.sign(
            { role: request.user.role },
            { sub: request.user.sub, expiresIn: '1d' }
         )

         return { token }
      }
   )
}
