import { hashPassword } from '../src/lib/hashPassword';
import { Race, UserRoleEnum } from "./generated/prisma";
import { makeAddress } from "./seed/functions/makeAddress";
import { makeHealthDepartment } from "./seed/functions/makeHealthDepartment";
import { makeProcedure } from "./seed/functions/makeProcedure";
import { makeUser } from "./seed/functions/makeUser";
import { prisma } from "./seed/prisma";

async function main() {
  try {
    await makeHealthDepartment({
      id: "health-dept-patos",
      name: "Secretaria de Saúde de Patos",
      city: "Patos",
      state: "PB",
      address: {
        id: "address-health-dept-patos",
        street: "Rua da Secretaria, 100",
        neighborhood: "Centro",
        city: "Patos",
        state: "PB",
        zipCode: "58700-000",
      },
      employees: [
        {
          employmentId: "employment-secretario",
          role: "secretario",
          user: {
            cpfOrCns: "12345678900",
            name: "secretario",
            birthDate: new Date("1990-01-01"),
            phone: "83999999999",
            email: "secretario@example.com",
            role: UserRoleEnum.ADMIN,
            race: Race.NOT_INFORMED,
            password: await hashPassword("123456"),
          },
        },
        {
          employmentId: "employment-gerente",
          role: "gerente",
          user: {
            cpfOrCns: "12345678901",
            name: "gerente",
            birthDate: new Date("1990-01-01"),
            phone: "83999999998",
            email: "gerente@example.com",
            role: UserRoleEnum.USER,
            race: Race.NOT_INFORMED,
            password: await hashPassword("123456"),
          },
        },
      ],
      establishments: [
        {
          id: "1234567",
          name: "Hospital Regional de Patos",
        },
        {
          id: "1234568",
          name: "Laboratório Municipal de Patos",
          employees: [
            {
              employmentId: "employment-digitador",
              role: "digitador",
              user: {
                cpfOrCns: "12345678902",
                name: "digitador",
                birthDate: new Date("1990-01-01"),
                phone: "83999999997",
                email: "digitador@example.com",
                role: UserRoleEnum.USER,
                race: Race.NOT_INFORMED,
                password: await hashPassword("123456"),
              },
            },
          ],
        },
      ],
    });

    await makeAddress({
      id: "address-paciente",
      street: "Rua do Paciente, 50",
      neighborhood: "Santo Antônio",
      city: "Patos",
      state: "PB",
      zipCode: "58701-000",
    });

    await makeUser({
      cpfOrCns: "12345678903",
      name: "paciente",
      birthDate: new Date("1996-03-15"),
      phone: "83999999996",
      email: "paciente@example.com",
      role: UserRoleEnum.USER,
      race: Race.BROWN,
      password: await hashPassword("123456"),
      addressId: "address-paciente",
    });

    await makeProcedure({
      id: "procedure-consulta-001",
      code: 101,
      date: new Date("2026-01-10"),
      establishmentId: "1234567",
      patientCpf: "12345678903",
      professionalCpf: "12345678901",
      enteredByCpf: "12345678902",
    });

    console.log("Seed completed.");
  } catch (error) {
    console.error("Seed failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

void main();
