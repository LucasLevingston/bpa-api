import type { FastifyInstance } from 'fastify'
import { prisma } from '@/lib/prisma'
import { getEmploymentContextByUserCPF } from '@/services/employment/getEmploymentContextByUserCPF'
import { listProcedures } from '@/services/procedure/listProcedures'
import {
   digitizerProductionQuerySchema,
   listProceduresResponseSchema,
} from '../schemas'
import { requireRole } from '../helpers/requireRole'

export async function digitizerProductionRoute(app: FastifyInstance) {
   app.get(
      '/:establishmentId/digitizers/:digitizerCpf/production',
      {
         schema: {
            tags: ['BPA Establishments'],
            security: [{ bearerAuth: [] }],
            params: digitizerProductionQuerySchema,
            response: {
               200: listProceduresResponseSchema,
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
               message: 'Only gerente or secretario can view digitizer production',
            })
         }

         const { establishmentId, digitizerCpf } = digitizerProductionQuerySchema.parse(
            request.params,
         )

         const establishment = await prisma.establishment.findUnique({
            where: { id: establishmentId },
            select: {
               id: true,
               healthDepartmentId: true,
            },
         })

         if (!establishment) {
            return errorReply.status(404).send({
               error: 'Not Found',
               message: 'Establishment not found',
            })
         }

         if (
            !requireRole(context.roles, ['secretario']) &&
            !context.healthDepartmentIds.includes(establishment.healthDepartmentId ?? '')
         ) {
            return errorReply.status(403).send({
               error: 'Forbidden',
               message: 'You cannot view digitizer production for this establishment',
            })
         }

         const digitizerEmployment = await prisma.employment.findFirst({
            where: {
               userCpf: digitizerCpf,
               establishmentId,
            },
            select: {
               id: true,
            },
         })

         if (!digitizerEmployment) {
            return errorReply.status(404).send({
               error: 'Not Found',
               message: 'Digitizer not found in this establishment',
            })
         }

         const procedures = await listProcedures({
            establishmentId,
            enteredByCpf: digitizerCpf,
         })

         return reply.send(procedures)
      },
   )
}
