import type { FastifyInstance } from 'fastify'
import { buildCsv } from '@/lib/buildCsv'
import { getEmploymentContextByUserCPF } from '@/services/employment/getEmploymentContextByUserCPF'
import { listEstablishments } from '@/services/establishment/listEstablishments'
import { listProcedures } from '@/services/procedure/listProcedures'
import {
   csvExportResponseSchema,
   exportProductionQuerySchema,
} from '../schemas'
import { requireRole } from '../helpers/requireRole'

export async function exportProductionRoute(app: FastifyInstance) {
   app.get(
      '/export',
      {
         schema: {
            tags: ['BPA Production'],
            security: [{ bearerAuth: [] }],
            querystring: exportProductionQuerySchema,
            response: {
               200: csvExportResponseSchema,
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
               message: 'Only gerente or secretario can export production',
            })
         }

         const query = exportProductionQuerySchema.parse(request.query)

         if (
            query.establishmentId &&
            !requireRole(context.roles, ['secretario'])
         ) {
            const allowedEstablishments = await listEstablishments({
               healthDepartmentIds: context.healthDepartmentIds,
            })

            const canAccessRequestedEstablishment = allowedEstablishments.some(
               (establishment) => establishment.id === query.establishmentId,
            )

            if (!canAccessRequestedEstablishment) {
               return errorReply.status(403).send({
                  error: 'Forbidden',
                  message: 'You cannot export production for this establishment',
               })
            }
         }

         const procedures = await listProcedures({
            establishmentId: query.establishmentId,
            establishmentIds:
               !query.establishmentId && !requireRole(context.roles, ['secretario'])
                  ? (
                       await listEstablishments({
                          healthDepartmentIds: context.healthDepartmentIds,
                       })
                    ).map((establishment) => establishment.id)
                  : undefined,
            enteredByCpf: query.enteredByCpf,
         })

         const csv = await buildCsv(
            procedures.map((procedure) => ({
               id: procedure.id,
               date: procedure.date.toISOString(),
               code: procedure.code,
               establishmentId: procedure.establishmentId,
               establishmentName: procedure.establishment.name,
               patientCpf: procedure.patientCpf,
               patientName: procedure.patient.name,
               professionalCpf: procedure.professionalCpf,
               professionalName: procedure.professional.name,
               enteredByCpf: procedure.enteredByCpf,
               enteredByName: procedure.enteredBy.name,
            })),
         )

         reply.header('Content-Type', 'text/csv; charset=utf-8')
         reply.header('Content-Disposition', 'attachment; filename="production-export.csv"')

         return reply.send(csv)
      },
   )
}
