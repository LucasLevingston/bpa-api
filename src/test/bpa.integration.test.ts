import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import app from '@/app'
import { prisma } from '@/lib/prisma'
import { clearDatabase } from './helpers/clearDatabase'
import { bootstrapBpaScenario } from './helpers/bootstrapBpaScenario'
import { loginWithCredentials } from './helpers/loginWithCredentials'

beforeAll(async () => {
   await app.ready()
})

beforeEach(async () => {
   await clearDatabase(prisma)
})

afterAll(async () => {
   await clearDatabase(prisma)
   await app.close()
   await prisma.$disconnect()
})

describe('BPA routes', () => {
   it('lets digitador create and list own procedures', async () => {
      const scenario = await bootstrapBpaScenario(app)
      const loginResponse = await loginWithCredentials(
         app,
         scenario.digitador.cpfOrCns,
         scenario.digitador.password,
      )
      const { token } = loginResponse.json() as { token: string }

      const createResponse = await app.inject({
         method: 'POST',
         url: '/bpa/procedures',
         headers: {
            authorization: `Bearer ${token}`,
         },
         payload: {
            code: 202,
            date: '2026-01-11T00:00:00.000Z',
            establishmentId: scenario.digitador.establishmentId,
            patientCpf: scenario.patient.cpfOrCns,
            professionalCpf: scenario.professional.cpfOrCns,
         },
      })

      expect(createResponse.statusCode).toBe(201)

      const listResponse = await app.inject({
         method: 'GET',
         url: '/bpa/procedures/mine',
         headers: {
            authorization: `Bearer ${token}`,
         },
      })

      expect(listResponse.statusCode).toBe(200)
      expect(listResponse.json()).toHaveLength(2)
   })

   it('lets gerente see establishments and production', async () => {
      const scenario = await bootstrapBpaScenario(app)
      const loginResponse = await loginWithCredentials(
         app,
         scenario.gerente.cpfOrCns,
         scenario.gerente.password,
      )
      const { token } = loginResponse.json() as { token: string }

      const establishmentsResponse = await app.inject({
         method: 'GET',
         url: '/bpa/establishments',
         headers: {
            authorization: `Bearer ${token}`,
         },
      })

      expect(establishmentsResponse.statusCode).toBe(200)
      expect(establishmentsResponse.json()).toHaveLength(2)

      const productionResponse = await app.inject({
         method: 'GET',
         url: `/bpa/establishments/${scenario.establishmentIds[0]}/production`,
         headers: {
            authorization: `Bearer ${token}`,
         },
      })

      expect(productionResponse.statusCode).toBe(200)
      expect(productionResponse.json()).toHaveLength(1)

      const digitizerProductionResponse = await app.inject({
         method: 'GET',
         url: `/bpa/establishments/${scenario.establishmentIds[0]}/digitizers/${scenario.digitador.cpfOrCns}/production`,
         headers: {
            authorization: `Bearer ${token}`,
         },
      })

      expect(digitizerProductionResponse.statusCode).toBe(200)
      expect(digitizerProductionResponse.json()).toHaveLength(1)
   })

   it('lets secretario see global overview and export production', async () => {
      const scenario = await bootstrapBpaScenario(app)
      const loginResponse = await loginWithCredentials(
         app,
         scenario.secretario.cpfOrCns,
         scenario.secretario.password,
      )
      const { token } = loginResponse.json() as { token: string }

      const overviewResponse = await app.inject({
         method: 'GET',
         url: '/bpa/production/overview',
         headers: {
            authorization: `Bearer ${token}`,
         },
      })

      expect(overviewResponse.statusCode).toBe(200)
      const overviewBody = overviewResponse.json() as {
         totalProcedures: number
      }
      expect(overviewBody.totalProcedures).toBe(1)

      const exportResponse = await app.inject({
         method: 'GET',
         url: '/bpa/production/export',
         headers: {
            authorization: `Bearer ${token}`,
         },
      })

      expect(exportResponse.statusCode).toBe(200)
      expect(exportResponse.headers['content-type']).toContain('text/csv')
      expect(exportResponse.body).toContain('procedure-bpa-1')
   })
})
