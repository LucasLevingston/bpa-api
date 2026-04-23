import type { FastifyInstance } from 'fastify'
import { getEmploymentContextByUserCPF } from '@/services/employment/getEmploymentContextByUserCPF'
import { listProcedures } from '@/services/procedure/listProcedures'
import { listProceduresResponseSchema } from '../schemas'
import { requireRole } from '../helpers/requireRole'

export async function listMyProceduresRoute(app: FastifyInstance) {
   app.get(
      '/mine',
      {
         schema: {
            tags: ['BPA Procedures'],
            security: [{ bearerAuth: [] }],
            response: {
               200: listProceduresResponseSchema,
            },
         },
      },
      async (request, reply) => {
         await request.jwtVerify()
         const errorReply = reply as any

         const context = await getEmploymentContextByUserCPF(request.user.sub)

         if (!requireRole(context.roles, ['digitador'])) {
            return errorReply.status(403).send({
               error: 'Forbidden',
               message: 'Only digitador can view their procedures',
            })
         }

         const procedures = await listProcedures({
            enteredByCpf: request.user.sub,
         })

         return reply.send(procedures)
      },
   )
}
