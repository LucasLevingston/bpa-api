import type { FastifyInstance } from "fastify";
import { z } from 'zod';
import {
   profileUserResponseSchema,
   unauthorizedResponseSchema,
} from "@/routes/auth/schemas";
import { getUserProfileByCPF } from "@/services/user";

const meResponseSchema = z.object({
   user: profileUserResponseSchema,
})

export async function meRoute(app: FastifyInstance) {
   app.get(
      "/me",
      {
         schema: {
            tags: ["Auth"],
            security: [{ bearerAuth: [] }],
            response: {
               200: meResponseSchema,
               401: unauthorizedResponseSchema,
            },
         },
      },
      async (request, reply) => {
         await request.jwtVerify();

         const user = await getUserProfileByCPF(request.user.sub);

         if (!user) {
            return reply.status(401).send({
               error: "Unauthorized",
               message: "User not found",
            });
         }

         return reply.send({ user });
      },
   );
}
