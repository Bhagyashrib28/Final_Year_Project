
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authRequest } from "@/lib/auth";

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      await authRequest("forgot-password/", {
        email: email.trim()
      });

      sessionStorage.setItem("homiq_pending_identifier", email.trim());

      router.push("/verify-otp?purpose=reset");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send OTP."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-[65vh] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-card border border-homiq-line bg-white p-9 shadow-card">

        <h1 className="text-center font-display text-2xl font-semibold">
          Forgot password?
        </h1>

        <p className="mt-2 text-center text-sm text-homiq-muted">
          Enter your registered email address. We will send you a password
          reset OTP.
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
            Registered email address

            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-lg border border-homiq-line px-4 py-3 text-sm"
              placeholder="you@example.com"
            />
          </label>

          <p className="text-sm text-homiq-muted">
            <span className="font-semibold text-homiq-forest">
              Email OTP verification
            </span>
            {" "}— Your OTP will be sent to this email inbox.
          </p>

          <button
            disabled={busy}
            className="w-full rounded-lg bg-homiq-forest py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            {busy ? "Sending..." : "Send OTP"}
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
