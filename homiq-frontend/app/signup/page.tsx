
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authRequest } from "@/lib/auth";

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: "",
    confirm_password: "",
    role: "buyer"
  });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      await authRequest("signup/", form);

      sessionStorage.setItem(
        "homiq_pending_identifier",
        form.email
      );

      router.push("/verify-otp?purpose=signup");

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to register."
      );
    } finally {
      setBusy(false);
    }
  }

  const input =
    "mt-2 w-full rounded-lg border border-homiq-line px-4 py-3 text-sm outline-none focus:border-homiq-forest";

  return (
    <div className="flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-xl rounded-card border border-homiq-line bg-white p-8 shadow-card md:p-10">

        <h1 className="text-center font-display text-2xl font-semibold text-homiq-ink">
          Join HomiQ Intelligence
        </h1>

        <p className="mt-2 text-center text-sm text-homiq-muted">
          Create an account to browse validated listings and run AI matches.
        </p>

        <form className="mt-8 space-y-4" onSubmit={submit}>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2">

            <label className="text-xs font-semibold uppercase tracking-wide text-homiq-muted">
              First name
              <input
                required
                name="first_name"
                value={form.first_name}
                onChange={update}
                className={input}
                placeholder="First name"
              />
            </label>

            <label className="text-xs font-semibold uppercase tracking-wide text-homiq-muted">
              Last name
              <input
                name="last_name"
                value={form.last_name}
                onChange={update}
                className={input}
                placeholder="Last name"
              />
            </label>

          </div>

          <label className="block text-xs font-semibold uppercase tracking-wide text-homiq-muted">
            Email address
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              className={input}
              placeholder="you@example.com"
            />
          </label>

          <label className="block text-xs font-semibold uppercase tracking-wide text-homiq-muted">
            Phone number
            <input
              required
              type="tel"
              name="phone"
              value={form.phone}
              onChange={update}
              className={input}
              placeholder="+919876543210"
            />
            <span className="mt-1 block normal-case">
              Use international format, e.g. +91...
            </span>
          </label>

          <div className="grid gap-4 sm:grid-cols-2">

            <label className="text-xs font-semibold uppercase tracking-wide text-homiq-muted">
              Password
              <input
                required
                minLength={8}
                type="password"
                name="password"
                value={form.password}
                onChange={update}
                className={input}
                placeholder="At least 8 characters"
              />
            </label>

            <label className="text-xs font-semibold uppercase tracking-wide text-homiq-muted">
              Confirm password
              <input
                required
                type="password"
                name="confirm_password"
                value={form.confirm_password}
                onChange={update}
                className={input}
                placeholder="Re-enter password"
              />
            </label>

          </div>

          <label className="block text-xs font-semibold uppercase tracking-wide text-homiq-muted">
            Account type
            <select
              name="role"
              value={form.role}
              onChange={update}
              className={input}
            >
              <option value="buyer">Buyer/Tenant</option>
              <option value="owner">Owner/Seller</option>
              <option value="provider">Service Provider</option>
            </select>
          </label>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-homiq-muted">
              Verification method
            </p>

            <div className="mt-2 rounded-lg border border-homiq-forest bg-homiq-forest px-3 py-3 text-center text-sm font-semibold text-white">
              <span>✉ Email OTP Verification</span>
            </div>

            <p className="mt-1 text-xs text-homiq-muted">
              A verification code will be sent to your email address.
            </p>
          </div>

          <button
            disabled={busy}
            className="w-full rounded-lg bg-homiq-forest py-3 text-sm font-semibold text-white transition hover:bg-homiq-forestlight disabled:opacity-60"
          >
            {busy ? "Creating account..." : "Create Account & Send OTP"}
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-homiq-muted">
          Already registered?{" "}
          <Link href="/login" className="font-semibold text-homiq-forest">
            Login Instead
          </Link>
        </p>

      </div>
    </div>
  );
}
