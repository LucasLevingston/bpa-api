import type { FastifyInstance } from 'fastify'
import { ZodError } from 'zod'

type ErrorWithDetails = {
   code?: string
   statusCode?: number
   name?: string
   message?: string
}

const isErrorWithDetails = (value: unknown): value is ErrorWithDetails => {
   return typeof value === 'object' && value !== null
}

export const errorHandler: FastifyInstance['errorHandler'] = (
   error,
   _request,
   reply
) => {
   console.error(error instanceof Error ? error.message : String(error))

   const parsedError: ErrorWithDetails = isErrorWithDetails(error)
      ? error
      : {}

   if (error instanceof ZodError) {
      return reply.status(400).send({
         error: 'Validation Error',
         message: 'Invalid request data',
         errors: error.flatten().fieldErrors,
      })
   } else if (parsedError.code === 'FST_ERR_VALIDATION') {
      return reply.status(400).send({
         error: 'Validation Error',
         message: parsedError.message ?? 'Invalid request data',
      })
   } else if (parsedError.statusCode) {
      return reply.status(parsedError.statusCode).send({
         error: parsedError.name ?? 'Error',
         message: parsedError.message ?? 'Request failed',
      })
   }

   return reply.status(500).send({
      error: parsedError.name ?? 'Internal Server Error',
      message: parsedError.message ?? 'Something went wrong',
   })
}