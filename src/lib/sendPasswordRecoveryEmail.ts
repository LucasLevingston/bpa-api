import nodemailer from 'nodemailer'
import { env } from '@/env'

export async function sendPasswordRecoveryEmail(
   to: string,
   resetUrl: string
) {
   const { NODE_ENV, SMTP_HOST, SMTP_PASSWORD, SMTP_PORT, SMTP_FROM, SMTP_USER } = env

   if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD) {
      if (NODE_ENV !== 'production') {
         console.log(`[password-recovery] ${to}: ${resetUrl}`)
         return
      }

      throw new Error('SMTP settings are required to send password recovery emails')
   }

   const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      auth: {
         user: SMTP_USER,
         pass: SMTP_PASSWORD,
      },
   })

   await transporter.sendMail({
      from: SMTP_FROM || SMTP_USER,
      to,
      subject: 'Password recovery',
      text: `Use this link to reset your password: ${resetUrl}`,
      html: `<p>Use this link to reset your password:</p><p><a href="${resetUrl}">${resetUrl}</a></p>`,
   })
}
