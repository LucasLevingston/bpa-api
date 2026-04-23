import type { EmploymentType, Race, UserRoleEnum } from "../generated/prisma";

export type SeedAddressInput = {
   id: string;
   street: string;
   city: string;
   state: string;
   zipCode: string;
   neighborhood: string;
};

export type SeedUserInput = {
   cpfOrCns: string;
   name: string;
   birthDate: Date;
   phone?: string;
   email?: string;
   race?: Race;
   role?: UserRoleEnum;
   password?: string;
   addressId?: string;
};

export type SeedEmploymentInput = {
   id: string;
   userCpf: string;
   type: EmploymentType;
   role: string;
   hiredAt?: Date;
   firedAt?: Date | null;
   isActive?: boolean;
   establishmentId?: string;
   healthDepartmentId?: string;
};

export type SeedProcedureInput = {
   id: string;
   code: number;
   date: Date;
   establishmentId: string;
   patientCpf: string;
   professionalCpf: string;
   enteredByCpf: string;
};

export type SeedEstablishmentInput = {
   id: string;
   name: string;
   employees?: Array<{
      employmentId: string;
      role: string;
      user: SeedUserInput;
   }>;
};

export type SeedHealthDepartmentInput = {
   id: string;
   name: string;
   city: string;
   state: string;
   address?: SeedAddressInput;
   employees?: Array<{
      employmentId: string;
      role: string;
      user: SeedUserInput;
   }>;
   establishments?: SeedEstablishmentInput[];
};

export type SeedEstablishmentRecordInput = {
   id: string;
   name: string;
   healthDepartmentId?: string;
};
