import { prisma } from "../prisma";
import type { SeedProcedureInput } from "../types";

export async function makeProcedure(data: SeedProcedureInput) {
   return prisma.procedure.upsert({
      where: { id: data.id },
      update: {
         code: data.code,
         date: data.date,
         establishmentId: data.establishmentId,
         patientCpf: data.patientCpf,
         professionalCpf: data.professionalCpf,
         enteredByCpf: data.enteredByCpf,
      },
      create: data,
   });
}
