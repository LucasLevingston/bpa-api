import type { FastifyInstance } from "fastify";
import { forgotPasswordRoute } from "./forgot-password";
import { loginRoute } from "./login";
import { meRoute } from "./me";
import { refreshRoute } from "./refresh";
import { registerRoute } from "./register";
import { resetPasswordRoute } from "./reset-password";

export async function authRoutes(app: FastifyInstance) {
   await app.register(registerRoute);
   await app.register(loginRoute);
   await app.register(meRoute);
   await app.register(refreshRoute);
   await app.register(forgotPasswordRoute);
   await app.register(resetPasswordRoute);
}
