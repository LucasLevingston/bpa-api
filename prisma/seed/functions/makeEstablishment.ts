import { prisma } from "../prisma";
import type { SeedEstablishmentRecordInput } from "../types";

export async function makeEstablishment(data: SeedEstablishmentRecordInput) {
   return prisma.establishment.upsert({
      where: { id: data.id },
      update: {
         name: data.name,
         healthDepartmentId: data.healthDepartmentId,
      },
      create: {
         id: data.id,
         name: data.name,
         healthDepartmentId: data.healthDepartmentId,
      },
   });
}
