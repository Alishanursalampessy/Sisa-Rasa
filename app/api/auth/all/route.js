import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

// Semua permintaan /api/auth/* ditangani Better Auth.
export const { GET, POST } = toNextJsHandler(auth);
