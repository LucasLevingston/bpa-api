import type { FastifyInstance } from "fastify";
import jwt from "jsonwebtoken";
import { env } from "@/env";
import { sendPasswordRecoveryEmail } from "@/lib/sendPasswordRecoveryEmail";
import {
   forgotPasswordBodySchema,
   passwordRecoveryResponseSchema,
} from "@/routes/auth/schemas";
import type { ForgotPasswordBody } from "@/routes/auth/types";
import { getUserByEmail } from "@/services/user";

const passwordRecoveryTokenExpiresIn = "15m";

export async function forgotPasswordRoute(app: FastifyInstance) {
   app.post(
      "/forgot-password",
      {
         schema: {
            tags: ["Auth"],
            body: forgotPasswordBodySchema,
            response: {
               200: passwordRecoveryResponseSchema,
            },
         },
      },
      async (request) => {
         const { email } = forgotPasswordBodySchema.parse(
            request.body,
         ) as ForgotPasswordBody;
         const user = await getUserByEmail(email);

         if (!user) {
            return {
               message: "If the email is registered, a recovery link was sent",
            };
         }

         const token = jwt.sign(
            { purpose: "password-recovery" },
            env.JWT_SECRET_KEY,
            {
               subject: user.cpfOrCns,
               expiresIn: passwordRecoveryTokenExpiresIn,
            },
         );

         const resetUrl = `${env.FRONTEND_URL}/reset-password?token=${token}`;

         await sendPasswordRecoveryEmail(email, resetUrl);

         return {
            message: "If the email is registered, a recovery link was sent",
            ...(env.NODE_ENV !== "production" ? { resetUrl } : {}),
         };
      },
   );
}
