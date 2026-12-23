import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// Sesi user yang sedang login, atau null. cache() membuat database
// cukup dibaca sekali walau dipanggil beberapa komponen di satu halaman.
export const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);

// Untuk route handler: balas 401 jika belum login.
export async function requireUser() {
  const session = await getSession();

  if (!session) {
    return {
      error: Response.json({ error: "Silakan login dulu" }, { status: 401 }),
    };
  }

  return { user: session.user };
}

// Untuk route handler: balas 401 jika belum login, 403 jika bukan admin.
export async function requireAdmin() {
  const { user, error } = await requireUser();

  if (error) return { error };

  if (user.role !== "admin") {
    return {
      error: Response.json(
        { error: "Hanya admin yang boleh" },
        { status: 403 },
      ),
    };
  }

  return { user };
}

// Untuk halaman: belum login dialihkan ke /login.
export async function wajibLogin() {
  const session = await getSession();

  if (!session) redirect("/login");

  return session.user;
}

// Untuk halaman dashboard: bukan admin dialihkan ke beranda.
export async function wajibAdmin() {
  const user = await wajibLogin();

  if (user.role !== "admin") redirect("/");

  return user;
}
