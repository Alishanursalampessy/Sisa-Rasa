import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";

export const auth = betterAuth({
  trustedOrigins: [
    "http://localhost:3000",
    "https://sisa-rasa-gamma.vercel.app",
  ],

  database: prismaAdapter(prisma, { provider: "postgresql" }),

  emailAndPassword: { enabled: true },

  user: {
    additionalFields: {
      // Pendaftar tidak bisa memilih role sendiri
      role: {
        type: "string",
        defaultValue: "pembeli",
        input: false,
      },
    },
  },
});
