import type { FastifyInstance } from 'fastify'
import { EmploymentType, Race, UserRoleEnum } from '../../../prisma/generated/prisma'
import { prisma } from '@/lib/prisma'

export type BootstrapBpaScenarioResult = {
   digitador: {
      cpfOrCns: string
      password: string
      establishmentId: string
   }
   gerente: {
      cpfOrCns: string
      password: string
      healthDepartmentId: string
   }
   secretario: {
      cpfOrCns: string
      password: string
   }
   patient: {
      cpfOrCns: string
   }
   professional: {
      cpfOrCns: string
   }
   establishmentIds: string[]
}

export async function bootstrapBpaScenario(app: FastifyInstance) {
   const digitador = {
      cpfOrCns: '70000000001',
      name: 'Digitador BPA',
      password: 'secret123',
      email: 'digitador.bpa@example.com',
   }

   const gerente = {
      cpfOrCns: '70000000002',
      name: 'Gerente BPA',
      password: 'secret123',
      email: 'gerente.bpa@example.com',
   }

   const secretario = {
      cpfOrCns: '70000000003',
      name: 'Secretario BPA',
      password: 'secret123',
      email: 'secretario.bpa@example.com',
   }

   const patient = {
      cpfOrCns: '70000000004',
      name: 'Paciente BPA',
      password: 'secret123',
      email: 'paciente.bpa@example.com',
   }

   const professional = {
      cpfOrCns: '70000000005',
      name: 'Profissional BPA',
      password: 'secret123',
      email: 'profissional.bpa@example.com',
   }

   const users = [digitador, gerente, secretario, patient, professional]

   for (const user of users) {
      await app.inject({
         method: 'POST',
         url: '/auth/register',
         payload: {
            cpfOrCns: user.cpfOrCns,
            name: user.name,
            birthDate: '1990-01-01',
            phone: '83999999999',
            email: user.email,
            race: Race.NOT_INFORMED,
            role: UserRoleEnum.USER,
            password: user.password,
         },
      })
   }

   const healthDepartmentId = 'health-dept-bpa'
   const establishmentIds = ['est-bpa-1', 'est-bpa-2']

   await prisma.address.create({
      data: {
         id: 'address-bpa-1',
         street: 'Rua Central, 10',
         city: 'Patos',
         state: 'PB',
         zipCode: '58700-000',
         neighborhood: 'Centro',
      },
   })

   await prisma.healthDepartment.create({
      data: {
         id: healthDepartmentId,
         name: 'Secretaria de Saúde BPA',
         city: 'Patos',
         state: 'PB',
         addressId: 'address-bpa-1',
      },
   })

   for (const establishmentId of establishmentIds) {
      await prisma.establishment.create({
         data: {
            id: establishmentId,
            name: establishmentId === 'est-bpa-1' ? 'Hospital BPA 1' : 'Laboratório BPA 2',
            healthDepartmentId,
         },
      })
   }

   await prisma.employment.create({
      data: {
         userCpf: digitador.cpfOrCns,
         type: EmploymentType.ESTABLISHMENT,
         role: 'digitador',
         establishmentId: establishmentIds[0],
         healthDepartmentId,
         hiredAt: new Date('2025-01-01'),
      },
   })

   await prisma.employment.create({
      data: {
         userCpf: gerente.cpfOrCns,
         type: EmploymentType.SECRETARIAT,
         role: 'gerente',
         healthDepartmentId,
         hiredAt: new Date('2025-01-01'),
      },
   })

   await prisma.employment.create({
      data: {
         userCpf: secretario.cpfOrCns,
         type: EmploymentType.SECRETARIAT,
         role: 'secretario',
         healthDepartmentId,
         hiredAt: new Date('2025-01-01'),
      },
   })

   await prisma.procedure.create({
      data: {
         id: 'procedure-bpa-1',
         code: 101,
         date: new Date('2026-01-10'),
         establishmentId: establishmentIds[0],
         patientCpf: patient.cpfOrCns,
         professionalCpf: professional.cpfOrCns,
         enteredByCpf: digitador.cpfOrCns,
      },
   })

   return {
      digitador: {
         cpfOrCns: digitador.cpfOrCns,
         password: digitador.password,
         establishmentId: establishmentIds[0],
      },
      gerente: {
         cpfOrCns: gerente.cpfOrCns,
         password: gerente.password,
         healthDepartmentId,
      },
      secretario: {
         cpfOrCns: secretario.cpfOrCns,
         password: secretario.password,
      },
      patient: {
         cpfOrCns: patient.cpfOrCns,
      },
      professional: {
         cpfOrCns: professional.cpfOrCns,
      },
      establishmentIds,
   } satisfies BootstrapBpaScenarioResult
}
