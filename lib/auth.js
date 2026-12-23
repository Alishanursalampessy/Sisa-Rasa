import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
  user: {
    additionalFields: {
      // input: false = pendaftar tidak bisa memilih role sendiri.
      role: { type: "string", defaultValue: "pembeli", input: false },
    },
  },
});
