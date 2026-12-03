"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import {
  clearAdminSessionCookie,
  createAdminSessionCookie,
  verifyAdminCredentials,
} from "@/lib/auth/admin-guard";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export interface LoginActionState {
  error: string | null;
}

export async function loginAction(
  _prevState: LoginActionState,
  formData: FormData
): Promise<LoginActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message || "Invalid login input.",
    };
  }

  const check = verifyAdminCredentials(
    parsed.data.email,
    parsed.data.password
  );

  if (!check.valid) {
    return {
      error: check.error || "Invalid email or password.",
    };
  }

  await createAdminSessionCookie(parsed.data.email);
  redirect("/admin/dashboard");
}

export async function logoutAction(): Promise<void> {
  await clearAdminSessionCookie();
  redirect("/admin/login");
}
