import type { FastifyInstance } from 'fastify'
import { prisma } from '@/lib/prisma'
import { getUserByCPF } from '@/services/user'
import { createProcedure } from '@/services/procedure/createProcedure'
import { getEmploymentContextByUserCPF } from '@/services/employment/getEmploymentContextByUserCPF'
import {
   createProcedureBodySchema,
   procedureResponseSchema,
} from '../schemas'
import { requireRole } from '../helpers/requireRole'

export async function createProcedureRoute(app: FastifyInstance) {
   app.post(
      '/',
      {
         schema: {
            tags: ['BPA Procedures'],
            security: [{ bearerAuth: [] }],
            body: createProcedureBodySchema,
            response: {
               201: procedureResponseSchema,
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
               message: 'Only digitador can create procedures',
            })
         }

         const body = createProcedureBodySchema.parse(request.body)

         const hasEstablishmentAssignment = context.employments.some(
            (employment) =>
               employment.type === 'ESTABLISHMENT' &&
               employment.establishmentId === body.establishmentId,
         )

         if (!hasEstablishmentAssignment) {
            return errorReply.status(403).send({
               error: 'Forbidden',
               message: 'Digitador can only create procedures for their own establishment',
            })
         }

         const [patient, professional, establishment] = await Promise.all([
            getUserByCPF(body.patientCpf),
            getUserByCPF(body.professionalCpf),
            prisma.establishment.findUnique({
               where: { id: body.establishmentId },
               select: {
                  id: true,
               },
            }),
         ])

         if (!patient) {
            return errorReply.status(404).send({
               error: 'Not Found',
               message: 'Patient not found',
            })
         }

         if (!professional) {
            return errorReply.status(404).send({
               error: 'Not Found',
               message: 'Professional not found',
            })
         }

         if (!establishment) {
            return errorReply.status(404).send({
               error: 'Not Found',
               message: 'Establishment not found',
            })
         }

         const createdProcedure = await createProcedure({
            code: body.code,
            date: body.date,
            establishmentId: body.establishmentId,
            patientCpf: body.patientCpf,
            professionalCpf: body.professionalCpf,
            enteredByCpf: request.user.sub,
         })

         return reply.status(201).send(createdProcedure)
      },
   )
}
