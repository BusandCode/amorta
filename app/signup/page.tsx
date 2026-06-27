"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
// import { AuthShell } from "../components/auth/auth-shell"
import { AuthShell } from "@/components/auth/auth-shell";

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setServerError(null);
    setIsLoading(true);

    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setIsLoading(false);

    if (!res.ok) {
      if (typeof data.error === "string") setServerError(data.error);
      else setErrors(data.error ?? {});
      return;
    }

    router.push("/login?signedUp=1");
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Takes a couple of minutes. You'll complete identity verification next."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink">Full name</label>
          <input
            id="name"
            required
            value={form.name}
            onChange={update("name")}
            className="mt-1.5 w-full rounded-lg border border-slate/30 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/20"
            placeholder="Andrew Adetokunbo"
          />
          {errors.name && <p className="mt-1 text-xs text-rust">{errors.name[0]}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink">Email</label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={update("email")}
            className="mt-1.5 w-full rounded-lg border border-slate/30 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/20"
            placeholder="you@example.com"
          />
          {errors.email && <p className="mt-1 text-xs text-rust">{errors.email[0]}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-ink">Phone number</label>
          <input
            id="phone"
            value={form.phone}
            onChange={update("phone")}
            className="mt-1.5 w-full rounded-lg border border-slate/30 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/20"
            placeholder="080…"
          />
          {errors.phone && <p className="mt-1 text-xs text-rust">{errors.phone[0]}</p>}
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-ink">Password</label>
          <input
            id="password"
            type="password"
            required
            value={form.password}
            onChange={update("password")}
            className="mt-1.5 w-full rounded-lg border border-slate/30 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/20"
            placeholder="At least 8 characters"
          />
          {errors.password && <p className="mt-1 text-xs text-rust">{errors.password[0]}</p>}
        </div>

        {serverError && (
          <p className="rounded-lg border border-rust/30 bg-rust/10 px-4 py-3 text-sm text-rust">{serverError}</p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-lg bg-leaf px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-forest disabled:opacity-60 cursor-pointer"
        >
          {isLoading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-leaf hover:underline">Log in</Link>
      </p>
    </AuthShell>
  );
}