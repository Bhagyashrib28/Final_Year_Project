
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authRequest } from "@/lib/auth";

export default function VerifyOtpPage() {
  const router = useRouter();
  const params = useSearchParams();
  const purpose = params.get("purpose") || "signup";

  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const savedEmail = sessionStorage.getItem("homiq_pending_identifier");
    if (savedEmail) {
      setIdentifier(savedEmail);
    }
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      if (purpose === "signup") {
        await authRequest("verify-signup/", {
          email: identifier.trim(),
          otp
        });

        sessionStorage.removeItem("homiq_pending_identifier");
        router.push("/login?verified=1");
      } else {
        sessionStorage.setItem("homiq_reset_identifier", identifier.trim());
        sessionStorage.setItem("homiq_reset_otp", otp);
        router.push("/reset-password");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "OTP verification failed."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-[65vh] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-card border border-homiq-line bg-white p-9 shadow-card">

        <h1 className="text-center font-display text-2xl font-semibold">
          Verify your account
        </h1>

        <p className="mt-2 text-center text-sm text-homiq-muted">
          Enter the six-digit OTP sent to your registered email address.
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
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="mt-2 w-full rounded-lg border border-homiq-line px-4 py-3 text-sm"
              placeholder="you@example.com"
            />
          </label>

          <label className="block text-xs font-semibold uppercase tracking-wide text-homiq-muted">
            6-digit OTP

            <input
              required
              inputMode="numeric"
              pattern="[0-9]{6}"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              className="mt-2 w-full rounded-lg border border-homiq-line px-4 py-3 text-center text-xl tracking-[0.5em]"
              placeholder="000000"
            />
          </label>

          <button
            disabled={busy}
            className="w-full rounded-lg bg-homiq-forest py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            {busy ? "Verifying..." : "Verify OTP"}
          </button>

        </form>

        <p className="mt-5 text-center text-sm text-homiq-muted">
          <Link href="/login" className="font-semibold text-homiq-forest">
            Back to Login
          </Link>
        </p>

      </div>
    </div>
  );
}
