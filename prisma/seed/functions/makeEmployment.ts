import { prisma } from "../prisma";
import type { SeedEmploymentInput } from "../types";

export async function makeEmployment(data: SeedEmploymentInput) {
   return prisma.employment.upsert({
      where: { id: data.id },
      update: {
         userCpf: data.userCpf,
         type: data.type,
         role: data.role,
         hiredAt: data.hiredAt ?? new Date(),
         firedAt: data.firedAt ?? null,
         isActive: data.isActive ?? true,
         establishmentId: data.establishmentId,
         healthDepartmentId: data.healthDepartmentId,
      },
      create: {
         id: data.id,
         userCpf: data.userCpf,
         type: data.type,
         role: data.role,
         hiredAt: data.hiredAt ?? new Date(),
         firedAt: data.firedAt ?? null,
         isActive: data.isActive ?? true,
         establishmentId: data.establishmentId,
         healthDepartmentId: data.healthDepartmentId,
      },
   });
}
