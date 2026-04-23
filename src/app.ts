import fastifyCookie from "@fastify/cookie";
import fastifyCors from "@fastify/cors";
import fastifyJwt from "@fastify/jwt";
import fastifySwagger from "@fastify/swagger";
import Scalar from "@scalar/fastify-api-reference";
import fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import { env } from "@/env";
import { bpaRoutes } from "@/routes/bpa";
import { authRoutes } from "@/routes/auth";
import { errorHandler } from "@/utils/error-handler/error-handler";

const { JWT_SECRET_KEY, NODE_ENV } = env;

const server = fastify({
  logger: {
    transport: {
      target: "pino-pretty",
      options: {
        translateTime: "HH:MM:ss Z",
        ignore: "pid,hostname",
      },
    },
  },
}).withTypeProvider<ZodTypeProvider>();

server.register(fastifyCors, {
  origin: "*",
});

server.register(fastifyJwt, {
  secret: JWT_SECRET_KEY || "secret-key",
});

if (NODE_ENV === "development") {
  server.register(fastifySwagger, {
    openapi: {
      info: {
        title: "BPA-WEB-API",
        description: "API from BPA-WEB",
        version: "1.0.0",
      },
      components: {
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            bearerFormat: "JWT",
          },
        },
      },
    },
  });
  server.register(Scalar, {
    routePrefix: "/docs",
    configuration: {
      theme: "kepler",
    },
  });
}

server.setValidatorCompiler(validatorCompiler);
server.setSerializerCompiler(serializerCompiler);
server.setErrorHandler(errorHandler);

server.register(fastifyCookie);
server.register(authRoutes, { prefix: "/auth" });
server.register(bpaRoutes, { prefix: "/bpa" });

server.get("/help", () => {
  return {
    message: "Welcome to BPA-WEB-API!",
  };
});

export default server;
