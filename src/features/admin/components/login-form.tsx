"use client";

import { useActionState } from "react";
import { Lock } from "lucide-react";
import {
  loginAction,
  type LoginActionState,
} from "@/features/admin/actions/auth-actions";

const initialState: LoginActionState = { error: null };

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
        >
          {state.error}
        </div>
      )}

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-xs font-semibold tracking-wide text-ink uppercase"
        >
          Admin Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="admin@example.com"
          className="w-full rounded-xl border border-silver bg-white px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-deep-blue"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-1.5 block text-xs font-semibold tracking-wide text-ink uppercase"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="Enter admin password"
          className="w-full rounded-xl border border-silver bg-white px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-deep-blue"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-deep-blue disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Lock className="h-4 w-4" aria-hidden="true" />
        <span>{isPending ? "Signing In..." : "Sign In to Admin"}</span>
      </button>
    </form>
  );
}
