import { z } from "zod";
import { Race, UserRoleEnum } from "../../../prisma/generated/prisma";

export const registerBodySchema = z.object({
   cpfOrCns: z.string().trim().min(11),
   name: z.string().trim().min(3),
   birthDate: z.coerce.date(),
   phone: z.string().trim().min(8).optional(),
   email: z.email().optional(),
   race: z.nativeEnum(Race),
   role: z.nativeEnum(UserRoleEnum).default(UserRoleEnum.USER),
   password: z.string().min(6),
});

export const loginBodySchema = z.object({
   cpfOrCns: z.string().trim().min(11),
   password: z.string().min(1),
});

export const forgotPasswordBodySchema = z.object({
   email: z.email(),
});

export const resetPasswordBodySchema = z.object({
   token: z.string().min(1),
   password: z.string().min(6),
});

export const conflictResponseSchema = z.object({
   error: z.string(),
   message: z.string(),
});

export const unauthorizedResponseSchema = z.object({
   error: z.string(),
   message: z.string(),
});

export const authUserResponseSchema = z.object({
   cpfOrCns: z.string(),
   name: z.string(),
   email: z.string().nullable(),
   role: z.nativeEnum(UserRoleEnum),
});

export const authSessionResponseSchema = z.object({
   token: z.string(),
   user: authUserResponseSchema,
});

export const passwordRecoveryResponseSchema = z.object({
   message: z.string(),
   resetUrl: z.string().optional(),
});

export const profileUserResponseSchema = z.object({
   cpfOrCns: z.string(),
   name: z.string(),
   email: z.string().nullable(),
   role: z.nativeEnum(UserRoleEnum),
   race: z.nativeEnum(Race),
   phone: z.string().nullable(),
});
