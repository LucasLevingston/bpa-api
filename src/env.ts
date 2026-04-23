import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
   PORT: z.coerce.number().default(3000),
   JWT_SECRET_KEY: z.string(),
   DATABASE_URL: z.string(),
   HOST: z.string().default('0.0.0.0'),
   FRONTEND_URL: z.string(),
   SMTP_HOST: z.string().optional(),
   SMTP_PORT: z.coerce.number().optional(),
   SMTP_USER: z.string().optional(),
   SMTP_PASSWORD: z.string().optional(),
   SMTP_FROM: z.string().optional(),
   NODE_ENV: z.enum(['test', 'development', 'production']),
})

export const env = {
   ...envSchema.parse(process.env),
}