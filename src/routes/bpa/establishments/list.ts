import type { FastifyInstance } from 'fastify'
import { getEmploymentContextByUserCPF } from '@/services/employment/getEmploymentContextByUserCPF'
import { listEstablishments } from '@/services/establishment/listEstablishments'
import { listEstablishmentsResponseSchema } from '../schemas'
import { requireRole } from '../helpers/requireRole'

export async function listEstablishmentsRoute(app: FastifyInstance) {
   app.get(
      '/',
      {
         schema: {
            tags: ['BPA Establishments'],
            security: [{ bearerAuth: [] }],
            response: {
               200: listEstablishmentsResponseSchema,
            },
         },
      },
      async (request, reply) => {
         await request.jwtVerify()
         const errorReply = reply as any

         const context = await getEmploymentContextByUserCPF(request.user.sub)

         if (!requireRole(context.roles, ['gerente', 'secretario'])) {
            return errorReply.status(403).send({
               error: 'Forbidden',
               message: 'Only gerente or secretario can view establishments',
            })
         }

         const establishments = await listEstablishments({
            healthDepartmentIds: requireRole(context.roles, ['secretario'])
               ? undefined
               : context.healthDepartmentIds,
         })

         return reply.send(establishments)
      },
   )
}
