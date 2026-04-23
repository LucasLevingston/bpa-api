import { prisma } from '@/lib/prisma'

export type ListProceduresFilters = {
   establishmentId?: string
   establishmentIds?: string[]
   enteredByCpf?: string
   patientCpf?: string
   professionalCpf?: string
}

export async function listProcedures(filters: ListProceduresFilters = {}) {
   return prisma.procedure.findMany({
      where: {
         establishmentId: filters.establishmentId,
         ...(filters.establishmentIds?.length
            ? {
                 establishmentId: {
                    in: filters.establishmentIds,
                 },
              }
            : {}),
         enteredByCpf: filters.enteredByCpf,
         patientCpf: filters.patientCpf,
         professionalCpf: filters.professionalCpf,
      },
      orderBy: {
         date: 'desc',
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
