import { EmploymentType } from "../../generated/prisma";
import { prisma } from "../prisma";
import type { SeedHealthDepartmentInput } from "../types";
import { makeAddress } from "./makeAddress";
import { makeEmployment } from "./makeEmployment";
import { makeEstablishment } from "./makeEstablishment";
import { makeUser } from "./makeUser";

export async function makeHealthDepartment(data: SeedHealthDepartmentInput) {
   const address = data.address ? await makeAddress(data.address) : null;

   const healthDepartment = await prisma.healthDepartment.upsert({
      where: { id: data.id },
      update: {
         name: data.name,
         city: data.city,
         state: data.state,
         addressId: address?.id,
      },
      create: {
         id: data.id,
         name: data.name,
         city: data.city,
         state: data.state,
         addressId: address?.id,
      },
   });

   for (const employee of data.employees ?? []) {
      await makeUser(employee.user);
      await makeEmployment({
         id: employee.employmentId,
         userCpf: employee.user.cpfOrCns,
         type: EmploymentType.SECRETARIAT,
         role: employee.role,
         healthDepartmentId: healthDepartment.id,
      });
   }

   for (const establishment of data.establishments ?? []) {
      const createdEstablishment = await makeEstablishment({
         id: establishment.id,
         name: establishment.name,
         healthDepartmentId: healthDepartment.id,
      });

      for (const employee of establishment.employees ?? []) {
         await makeUser(employee.user);
         await makeEmployment({
            id: employee.employmentId,
            userCpf: employee.user.cpfOrCns,
            type: EmploymentType.ESTABLISHMENT,
            role: employee.role,
            establishmentId: createdEstablishment.id,
         });
      }
   }

   return healthDepartment;
}
