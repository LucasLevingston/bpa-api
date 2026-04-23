import { prisma } from '@/lib/prisma'

export type CreateProcedureInput = {
   code: number
   date?: Date
   establishmentId: string
   patientCpf: string
   professionalCpf: string
   enteredByCpf: string
}

export async function createProcedure(input: CreateProcedureInput) {
   return prisma.procedure.create({
      data: {
         code: input.code,
         date: input.date ?? new Date(),
         establishmentId: input.establishmentId,
         patientCpf: input.patientCpf,
         professionalCpf: input.professionalCpf,
         enteredByCpf: input.enteredByCpf,
      },
      include: {
         establishment: {
            select: {
               id: true,
               name: true,
            },
         },
         patient: {
            select: {
               cpfOrCns: true,
               name: true,
            },
         },
         professional: {
            select: {
               cpfOrCns: true,
               name: true,
            },
         },
         enteredBy: {
            select: {
               cpfOrCns: true,
               name: true,
            },
         },
      },
   })
}
