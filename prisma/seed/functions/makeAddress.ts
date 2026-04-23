import { prisma } from "../prisma";
import type { SeedAddressInput } from "../types";

export async function makeAddress(data: SeedAddressInput) {
   return prisma.address.upsert({
      where: { id: data.id },
      update: {
         street: data.street,
         city: data.city,
         state: data.state,
         zipCode: data.zipCode,
         neighborhood: data.neighborhood,
      },
      create: data,
   });
}
