"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";

export function NavBar({ name, role }: { name: string; role: string }) {
  return (
    <header className="border-b border-slate/10 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/dashboard" className="font-display text-lg font-semibold text-forest">
          Loan Manager
        </Link>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-medium text-ink">{name}</p>
            <p className="text-xs capitalize text-slate">{role.toLowerCase().replace("_", " ")}</p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="rounded-lg border border-slate/30 px-3 py-1.5 text-sm font-medium text-slate transition hover:border-rust/40 hover:text-rust"
          >
            Log out
          </button>
        </div>
      </div>
    </header>
  );
}