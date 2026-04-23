import type { FastifyInstance } from 'fastify'
import { listEstablishmentsRoute } from './establishments/list'
import { digitizerProductionRoute } from './establishments/digitizer-production'
import { establishmentProductionRoute } from './establishments/production'
import { createProcedureRoute } from './procedures/create'
import { listMyProceduresRoute } from './procedures/mine'
import { exportProductionRoute } from './production/export'
import { productionOverviewRoute } from './production/overview'

export async function bpaRoutes(app: FastifyInstance) {
   await app.register(createProcedureRoute, { prefix: '/procedures' })
   await app.register(listMyProceduresRoute, { prefix: '/procedures' })
   await app.register(listEstablishmentsRoute, { prefix: '/establishments' })
   await app.register(establishmentProductionRoute, { prefix: '/establishments' })
   await app.register(digitizerProductionRoute, { prefix: '/establishments' })
   await app.register(productionOverviewRoute, { prefix: '/production' })
   await app.register(exportProductionRoute, { prefix: '/production' })
}
