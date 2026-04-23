import { prisma } from '@/lib/prisma'

export type ListEstablishmentsFilters = {
   healthDepartmentIds?: string[]
}

export async function listEstablishments(filters: ListEstablishmentsFilters = {}) {
   return prisma.establishment.findMany({
      where: filters.healthDepartmentIds?.length
         ? {
              healthDepartmentId: {
                 in: filters.healthDepartmentIds,
              },
           }
         : undefined,
      orderBy: {
         name: 'asc',
      },
      include: {
         healthDepartment: {
            select: {
               id: true,
               name: true,
               city: true,
               state: true,
            },
         },
         _count: {
            select: {
               procedures: true,
               employments: true,
            },
         },
      },
   })
}
