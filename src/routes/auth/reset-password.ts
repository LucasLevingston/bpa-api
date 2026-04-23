import type { FastifyInstance } from "fastify";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { env } from "@/env";
import { hashPassword } from "@/lib/hashPassword";
import {
   passwordRecoveryResponseSchema,
   resetPasswordBodySchema,
} from "@/routes/auth/schemas";
import type { ResetPasswordBody } from "@/routes/auth/types";
import { updateUserPasswordByCPF } from "@/services/user";

const passwordRecoveryTokenPurpose = "password-recovery";

type PasswordRecoveryTokenPayload = JwtPayload & {
   purpose?: string;
};

export async function resetPasswordRoute(app: FastifyInstance) {
   app.post(
      "/reset-password",
      {
         schema: {
            tags: ["Auth"],
            body: resetPasswordBodySchema,
            response: {
               200: passwordRecoveryResponseSchema,
            },
         },
      },
      async (request) => {
         const { token, password } = resetPasswordBodySchema.parse(
            request.body,
         ) as ResetPasswordBody;

         const decoded = jwt.verify(
            token,
            env.JWT_SECRET_KEY,
         ) as PasswordRecoveryTokenPayload;

         if (decoded.purpose !== passwordRecoveryTokenPurpose || !decoded.sub) {
            throw new Error("Invalid password recovery token");
         }

         const passwordHash = await hashPassword(password);
         await updateUserPasswordByCPF(decoded.sub, passwordHash);

         return {
            message: "Password updated successfully",
         };
      },
   );
}
