
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authRequest } from "@/lib/auth";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    setBusy(true);

    try {
      const email =
        sessionStorage.getItem("homiq_reset_identifier") || "";

      const otp =
        sessionStorage.getItem("homiq_reset_otp") || "";

      if (!email || !otp) {
        setError("Email or OTP is missing. Please request a new OTP.");
        setBusy(false);
        return;
      }

      await authRequest("reset-password/", {
        email,
        otp,
        password,
        confirm_password: confirm
      });

      sessionStorage.removeItem("homiq_reset_identifier");
      sessionStorage.removeItem("homiq_reset_otp");
      sessionStorage.removeItem("homiq_pending_identifier");

      router.push("/login?reset=1");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not reset password."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-[65vh] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-card border border-homiq-line bg-white p-9 shadow-card">

        <h1 className="text-center font-display text-2xl font-semibold">
          Set a new password
        </h1>

        <p className="mt-2 text-center text-sm text-homiq-muted">
          Choose a strong password with at least 8 characters.
        </p>

        <form onSubmit={submit} className="mt-8 space-y-5">

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <label className="block text-xs font-semibold uppercase tracking-wide text-homiq-muted">
            New password

            <input
              required
              minLength={8}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-lg border border-homiq-line px-4 py-3"
            />
          </label>

          <label className="block text-xs font-semibold uppercase tracking-wide text-homiq-muted">
            Confirm password

            <input
              required
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="mt-2 w-full rounded-lg border border-homiq-line px-4 py-3"
            />
          </label>

          <button
            disabled={busy}
            className="w-full rounded-lg bg-homiq-forest py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            {busy ? "Updating..." : "Reset Password"}
          </button>

        </form>

        <p className="mt-5 text-center text-sm">
          <Link href="/login" className="font-semibold text-homiq-forest">
            Back to Login
          </Link>
        </p>

      </div>
    </div>
  );
}
