import { z } from 'zod'

const userSummarySchema = z.object({
   cpfOrCns: z.string(),
   name: z.string(),
})

const establishmentSummarySchema = z.object({
   id: z.string(),
   name: z.string(),
})

export const createProcedureBodySchema = z.object({
   code: z.coerce.number().int().positive(),
   date: z.coerce.date().optional(),
   establishmentId: z.string().min(1),
   patientCpf: z.string().min(1),
   professionalCpf: z.string().min(1),
})

export const procedureResponseSchema = z.object({
   id: z.string(),
   code: z.number(),
   date: z.any(),
   establishmentId: z.string(),
   patientCpf: z.string(),
   professionalCpf: z.string(),
   enteredByCpf: z.string(),
   establishment: establishmentSummarySchema,
   patient: userSummarySchema,
   professional: userSummarySchema,
   enteredBy: userSummarySchema,
})

export const listProceduresResponseSchema = z.array(procedureResponseSchema)

export const establishmentResponseSchema = z.object({
   id: z.string(),
   name: z.string(),
   healthDepartmentId: z.string().nullable(),
   healthDepartment: z
      .object({
         id: z.string(),
         name: z.string(),
         city: z.string(),
         state: z.string(),
      })
      .nullable(),
   _count: z.object({
      procedures: z.number(),
      employments: z.number(),
   }),
})

export const listEstablishmentsResponseSchema = z.array(establishmentResponseSchema)

export const establishmentProductionQuerySchema = z.object({
   establishmentId: z.string().min(1),
})

export const digitizerProductionQuerySchema = z.object({
   establishmentId: z.string().min(1),
   digitizerCpf: z.string().min(1),
})

export const exportProductionQuerySchema = z.object({
   establishmentId: z.string().min(1).optional(),
   enteredByCpf: z.string().min(1).optional(),
})

export const productionOverviewResponseSchema = z.object({
   totalProcedures: z.number(),
   byEstablishment: z.array(
      z.object({
         establishmentId: z.string(),
         establishmentName: z.string(),
         proceduresCount: z.number(),
      }),
   ),
   byDigitizer: z.array(
      z.object({
         digitizerCpf: z.string(),
         digitizerName: z.string(),
         establishmentId: z.string(),
         establishmentName: z.string(),
         proceduresCount: z.number(),
      }),
   ),
})

export const csvExportResponseSchema = z.string()
