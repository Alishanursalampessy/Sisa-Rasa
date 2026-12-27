import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";

// Login Google hanya aktif jika kuncinya ada di environment.
export const googleAktif = Boolean(
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET,
);
export const auth = betterAuth({
  trustedOrigins: [
    "http://localhost:3000",
    "https://sisa-rasa-gamma.vercel.app",
  ],

  database: prismaAdapter(prisma, { provider: "postgresql" }),

  emailAndPassword: { enabled: true },

  socialProviders: googleAktif
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        },
      }
    : {},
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
