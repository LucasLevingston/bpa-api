import type { FastifyInstance } from "fastify";
import { hashPassword } from "@/lib/hashPassword";
import {
   authSessionResponseSchema,
   conflictResponseSchema,
   registerBodySchema,
} from "@/routes/auth/schemas";
import type { RegisterBody } from '@/routes/auth/types';
import { createUser, getUserByCPF, getUserByEmail } from '@/services/user';

export async function registerRoute(app: FastifyInstance) {
   app.post(
      "/register",
      {
         schema: {
            tags: ["Auth"],
            body: registerBodySchema,
            response: {
               201: authSessionResponseSchema,
               409: conflictResponseSchema,
            },
         },
      },
      async (request, reply) => {
         const { cpfOrCns, name, birthDate, phone, email, race, role, password } =
            registerBodySchema.parse(request.body) as RegisterBody;

         const existingUserByCpf = await getUserByCPF(cpfOrCns);

         if (existingUserByCpf) {
            return reply.status(409).send({
               error: "Conflict",
               message: "Cpf/CNS already registered",
            });
         }

         if (email) {
            const existingUserByEmail = await getUserByEmail(email);

            if (existingUserByEmail) {
               return reply.status(409).send({
                  error: "Conflict",
                  message: "Email already registered",
               });
            }
         }

         const passwordHash = await hashPassword(password);
         const user = await createUser({
            cpfOrCns,
            name,
            birthDate,
            phone,
            email,
            race,
            role,
            password: passwordHash,
         });

         const token = await reply.jwtSign(
            { role: user.role },
            { sub: user.cpfOrCns, expiresIn: "1d" },
         );

         return reply.status(201).send({ token, user });
      },
   );
}
