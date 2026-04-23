import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import app from "@/app";
import { prisma } from "@/lib/prisma";
import type { Race, UserRoleEnum } from "../../prisma/generated/prisma";
import { baseUser } from "./helpers/baseUser";
import { clearDatabase } from "./helpers/clearDatabase";
import { loginUser } from "./helpers/loginUser";
import { registerUser } from "./helpers/registerUser";

type AuthSessionResponse = {
   token: string;
   user: {
      cpfOrCns: string;
      name: string;
      email: string | null;
      role: UserRoleEnum;
   };
};

type ProfileResponse = {
   user: {
      cpfOrCns: string;
      name: string;
      email: string | null;
      role: UserRoleEnum;
      race: Race;
      phone: string | null;
   };
};

type RecoveryResponse = {
   message: string;
   resetUrl?: string;
};

type ErrorResponse = {
   error: string;
   message: string;
};

beforeAll(async () => {
   await app.ready();
});

beforeEach(async () => {
   await clearDatabase(prisma);
});

afterAll(async () => {
   await clearDatabase(prisma);
   await app.close();
   await prisma.$disconnect();
});

describe("Help route", () => {
   it("returns the welcome message", async () => {
      const response = await app.inject({
         method: "GET",
         url: "/help",
      });

      expect(response.statusCode).toBe(200);
      expect(response.json()).toEqual({
         message: "Welcome to BPA-WEB-API!",
      });
   });
});

describe("Auth routes", () => {
   it("rejects invalid register payloads", async () => {
      const response = await app.inject({
         method: "POST",
         url: "/auth/register",
         payload: {
            cpfOrCns: "123",
            name: "",
            birthDate: "invalid-date",
            email: "not-an-email",
            race: "WHITE",
            role: "USER",
            password: "123",
         },
      });

      expect(response.statusCode).toBe(400);
   });

   it("registers a user", async () => {
      const response = await registerUser(app);

      expect(response.statusCode).toBe(201);

      const body = response.json() as AuthSessionResponse;
      expect(body.token).toEqual(expect.any(String));
      expect(body.user).toEqual({
         cpfOrCns: baseUser.cpfOrCns,
         name: baseUser.name,
         email: baseUser.email,
         role: baseUser.role,
      });

      const storedUser = await prisma.user.findUnique({
         where: { cpfOrCns: baseUser.cpfOrCns },
      });

      expect(storedUser).not.toBeNull();
      expect(storedUser?.password).not.toBe(baseUser.password);
   });

   it("blocks duplicate cpf registration", async () => {
      await registerUser(app);

      const response = await registerUser(app, {
         email: "another@example.com",
      });

      expect(response.statusCode).toBe(409);
      expect(response.json()).toEqual({
         error: "Conflict",
         message: "Cpf/CNS already registered",
      });
   });

   it("blocks duplicate email registration", async () => {
      await registerUser(app);

      const response = await registerUser(app, {
         cpfOrCns: "10987654321",
      });

      expect(response.statusCode).toBe(409);
      expect(response.json()).toEqual({
         error: "Conflict",
         message: "Email already registered",
      });
   });

   it("logs in with valid credentials", async () => {
      await registerUser(app);

      const response = await loginUser(app);

      expect(response.statusCode).toBe(200);
      const body = response.json() as AuthSessionResponse;
      expect(body.token).toEqual(expect.any(String));
      expect(body.user).toEqual({
         cpfOrCns: baseUser.cpfOrCns,
         name: baseUser.name,
         email: baseUser.email,
         role: baseUser.role,
      });
   });

   it("rejects invalid login credentials", async () => {
      await registerUser(app);

      const response = await loginUser(app, "wrong-password");

      expect(response.statusCode).toBe(401);
      expect(response.json()).toEqual({
         error: "Unauthorized",
         message: "Invalid credentials",
      });
   });

   it("rejects login for an unknown cpf", async () => {
      const response = await app.inject({
         method: "POST",
         url: "/auth/login",
         payload: {
            cpfOrCns: "99999999999",
            password: "secret123",
         },
      });

      expect(response.statusCode).toBe(401);
      expect(response.json()).toEqual({
         error: "Unauthorized",
         message: "Invalid credentials",
      } satisfies ErrorResponse);
   });

   it("rejects invalid login payloads", async () => {
      const response = await app.inject({
         method: "POST",
         url: "/auth/login",
         payload: {
            cpfOrCns: "123",
            password: "",
         },
      });

      expect(response.statusCode).toBe(400);
   });

   it("returns the authenticated user profile", async () => {
      await registerUser(app);
      const loginResponse = await loginUser(app);
      const { token } = loginResponse.json() as AuthSessionResponse;

      const response = await app.inject({
         method: "GET",
         url: "/auth/me",
         headers: {
            authorization: `Bearer ${token}`,
         },
      });

      expect(response.statusCode).toBe(200);
      expect(response.json()).toEqual({
         user: {
            cpfOrCns: baseUser.cpfOrCns,
            name: baseUser.name,
            email: baseUser.email,
            role: baseUser.role,
            race: baseUser.race,
            phone: baseUser.phone,
         },
      } satisfies ProfileResponse);
   });

   it("rejects missing auth on profile route", async () => {
      const response = await app.inject({
         method: "GET",
         url: "/auth/me",
      });

      expect(response.statusCode).toBe(401);
   });

   it("rejects invalid auth token on profile route", async () => {
      const response = await app.inject({
         method: "GET",
         url: "/auth/me",
         headers: {
            authorization: "Bearer invalid-token",
         },
      });

      expect(response.statusCode).toBe(401);
   });

   it("refreshes the jwt token", async () => {
      await registerUser(app);
      const loginResponse = await loginUser(app);
      const { token } = loginResponse.json() as AuthSessionResponse;

      const response = await app.inject({
         method: "POST",
         url: "/auth/refresh",
         headers: {
            authorization: `Bearer ${token}`,
         },
      });

      expect(response.statusCode).toBe(200);
      expect(response.json()).toEqual({
         token: expect.any(String),
      });
   });

   it("rejects invalid auth token on refresh route", async () => {
      const response = await app.inject({
         method: "POST",
         url: "/auth/refresh",
         headers: {
            authorization: "Bearer invalid-token",
         },
      });

      expect(response.statusCode).toBe(401);
   });

   it("returns the generic recovery message for unknown emails", async () => {
      const response = await app.inject({
         method: "POST",
         url: "/auth/forgot-password",
         payload: {
            email: "missing@example.com",
         },
      });

      expect(response.statusCode).toBe(200);
      expect(response.json()).toEqual({
         message: "If the email is registered, a recovery link was sent",
      } satisfies RecoveryResponse);
   });

   it("rejects invalid forgot-password payloads", async () => {
      const response = await app.inject({
         method: "POST",
         url: "/auth/forgot-password",
         payload: {
            email: "not-an-email",
         },
      });

      expect(response.statusCode).toBe(400);
   });

   it("creates a recovery link for registered emails", async () => {
      await registerUser(app);

      const response = await app.inject({
         method: "POST",
         url: "/auth/forgot-password",
         payload: {
            email: baseUser.email,
         },
      });

      expect(response.statusCode).toBe(200);
      const body = response.json() as RecoveryResponse;
      expect(body.message).toBe(
         "If the email is registered, a recovery link was sent",
      );
      expect(body.resetUrl).toEqual(expect.any(String));
   });

   it("rejects invalid reset-password payloads", async () => {
      const response = await app.inject({
         method: "POST",
         url: "/auth/reset-password",
         payload: {
            token: "",
            password: "123",
         },
      });

      expect(response.statusCode).toBe(400);
   });

   it("rejects invalid reset token", async () => {
      const response = await app.inject({
         method: "POST",
         url: "/auth/reset-password",
         payload: {
            token: "invalid-token",
            password: "new-secret-123",
         },
      });

      expect(response.statusCode).toBe(500);
      expect(response.json()).toEqual({
         error: "JsonWebTokenError",
         message: "jwt malformed",
      });
   });

   it("resets the password and allows login with the new one", async () => {
      await registerUser(app);

      const forgotResponse = await app.inject({
         method: "POST",
         url: "/auth/forgot-password",
         payload: {
            email: baseUser.email,
         },
      });

      const forgotBody = forgotResponse.json() as RecoveryResponse;
      const resetUrl = new URL(forgotBody.resetUrl as string);
      const token = resetUrl.searchParams.get("token");

      expect(token).toEqual(expect.any(String));

      const resetResponse = await app.inject({
         method: "POST",
         url: "/auth/reset-password",
         payload: {
            token,
            password: "new-secret-123",
         },
      });

      expect(resetResponse.statusCode).toBe(200);
      expect(resetResponse.json()).toEqual({
         message: "Password updated successfully",
      });

      const oldLoginResponse = await loginUser(app);
      expect(oldLoginResponse.statusCode).toBe(401);

      const newLoginResponse = await app.inject({
         method: "POST",
         url: "/auth/login",
         payload: {
            cpfOrCns: baseUser.cpfOrCns,
            password: "new-secret-123",
         },
      });

      expect(newLoginResponse.statusCode).toBe(200);
   });
});
