import { Race, UserRoleEnum } from '../../../prisma/generated/prisma'

export const baseUser = {
   cpfOrCns: '12345678901',
   name: 'Integration Test User',
   birthDate: '1995-05-10',
   phone: '11999999999',
   email: 'integration@example.com',
   race: Race.WHITE,
   role: UserRoleEnum.USER,
   password: 'secret123',
}
