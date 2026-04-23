import { Race, UserRoleEnum } from "../../generated/prisma";
import { prisma } from "../prisma";
import type { SeedUserInput } from "../types";

export async function makeUser(data: SeedUserInput) {
   return prisma.user.upsert({
      where: { cpfOrCns: data.cpfOrCns },
      update: {
         name: data.name,
         birthDate: data.birthDate,
         phone: data.phone,
         email: data.email,
         race: data.race ?? Race.NOT_INFORMED,
         role: data.role ?? UserRoleEnum.USER,
         password: data.password ?? "123456",
         addressId: data.addressId,
      },
      create: {
         cpfOrCns: data.cpfOrCns,
         name: data.name,
         birthDate: data.birthDate,
         phone: data.phone,
         email: data.email,
         race: data.race ?? Race.NOT_INFORMED,
         role: data.role ?? UserRoleEnum.USER,
         password: data.password ?? "123456",
         addressId: data.addressId,
      },
   });
}
