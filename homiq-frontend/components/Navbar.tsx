
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/ai-recommendation", label: "AI Recommendation" },
  { href: "/virtual-tours/zenith-peak-penthouse", label: "Virtual Tours" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const check = () => {
      setLoggedIn(Boolean(sessionStorage.getItem("homiq_access")));
    };

    check();

    window.addEventListener("storage", check);
    window.addEventListener("homiq-auth-change", check);

    return () => {
      window.removeEventListener("storage", check);
      window.removeEventListener("homiq-auth-change", check);
    };
  }, []);

  function logout() {
    sessionStorage.removeItem("homiq_access");
    sessionStorage.removeItem("homiq_refresh");
    sessionStorage.removeItem("homiq_user");

    setLoggedIn(false);
    window.dispatchEvent(new Event("homiq-auth-change"));

    router.push("/login");
  }

  return (
    <header className="border-b border-homiq-line bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-homiq-forest text-white font-display text-lg">
            Q
          </span>
          <span className="font-display text-xl font-semibold text-homiq-ink">
            HomiQ
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-homiq-ink/80 transition hover:text-homiq-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">

          <Link
            href="/login"
            className="text-sm font-semibold text-homiq-ink"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="rounded-lg bg-homiq-forest px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-homiq-forestlight"
          >
            Get Started
          </Link>

          {loggedIn && (
            <button
              onClick={logout}
              className="text-sm font-semibold text-homiq-ink"
            >
              Logout
            </button>
          )}

        </div>
      </div>
    </header>
  );
}
