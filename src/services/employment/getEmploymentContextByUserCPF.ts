import { prisma } from '@/lib/prisma'

export async function getEmploymentContextByUserCPF(userCpf: string) {
   const employments = await prisma.employment.findMany({
      where: { userCpf },
      select: {
         role: true,
         type: true,
         establishmentId: true,
         healthDepartmentId: true,
      },
   })

   return {
      employments,
      roles: [...new Set(employments.map((employment) => employment.role))],
      establishmentIds: [
         ...new Set(
            employments
               .map((employment) => employment.establishmentId)
               .filter((value): value is string => Boolean(value)),
         ),
      ],
      healthDepartmentIds: [
         ...new Set(
            employments
               .map((employment) => employment.healthDepartmentId)
               .filter((value): value is string => Boolean(value)),
         ),
      ],
   }
}
