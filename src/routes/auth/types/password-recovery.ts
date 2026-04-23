export type ForgotPasswordBody = {
   email: string
}

export type ResetPasswordBody = {
   token: string
   password: string
}

export type PasswordRecoveryResponse = {
   message: string
   resetUrl?: string
}
