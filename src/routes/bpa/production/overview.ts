import type { FastifyInstance } from 'fastify'
import { getEmploymentContextByUserCPF } from '@/services/employment/getEmploymentContextByUserCPF'
import { listProcedures } from '@/services/procedure/listProcedures'
import { productionOverviewResponseSchema } from '../schemas'
import { requireRole } from '../helpers/requireRole'

export async function productionOverviewRoute(app: FastifyInstance) {
   app.get(
      '/overview',
      {
         schema: {
            tags: ['BPA Production'],
            security: [{ bearerAuth: [] }],
            response: {
               200: productionOverviewResponseSchema,
            },
         },
      },
      async (request, reply) => {
         await request.jwtVerify()
         const errorReply = reply as any

         const context = await getEmploymentContextByUserCPF(request.user.sub)

         if (!requireRole(context.roles, ['secretario'])) {
            return errorReply.status(403).send({
               error: 'Forbidden',
               message: 'Only secretario can view the global production overview',
            })
         }

         const procedures = await listProcedures()

         const byEstablishmentMap = new Map<
            string,
            { establishmentId: string; establishmentName: string; proceduresCount: number }
         >()
         const byDigitizerMap = new Map<
            string,
            {
               digitizerCpf: string
               digitizerName: string
               establishmentId: string
               establishmentName: string
               proceduresCount: number
            }
         >()

         for (const procedure of procedures) {
            const establishmentKey = procedure.establishmentId
            const establishmentEntry = byEstablishmentMap.get(establishmentKey)

            if (establishmentEntry) {
               establishmentEntry.proceduresCount += 1
            } else {
               byEstablishmentMap.set(establishmentKey, {
                  establishmentId: procedure.establishmentId,
                  establishmentName: procedure.establishment.name,
                  proceduresCount: 1,
               })
            }

            const digitizerKey = `${procedure.enteredByCpf}:${procedure.establishmentId}`
            const digitizerEntry = byDigitizerMap.get(digitizerKey)

            if (digitizerEntry) {
               digitizerEntry.proceduresCount += 1
            } else {
               byDigitizerMap.set(digitizerKey, {
                  digitizerCpf: procedure.enteredByCpf,
                  digitizerName: procedure.enteredBy.name,
                  establishmentId: procedure.establishmentId,
                  establishmentName: procedure.establishment.name,
                  proceduresCount: 1,
               })
            }
         }

         return reply.send({
            totalProcedures: procedures.length,
            byEstablishment: [...byEstablishmentMap.values()],
            byDigitizer: [...byDigitizerMap.values()],
         })
      },
   )
}
