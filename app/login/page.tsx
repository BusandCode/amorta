"use client";

import { Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AuthShell } from "../components/auth/auth-shell"

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const justSignedUp = searchParams.get("signedUp") === "1";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const result = await signIn("credentials", { email, password, redirect: false });
    setIsLoading(false);

    if (result?.error) {
      setError("That email and password don't match an account.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to check your application status, repayment schedule, and balance."
    >
      {justSignedUp && (
        <p className="mb-4 rounded-lg border border-leaf/30 bg-mint px-4 py-3 text-sm text-forest">
          Account created. Log in to continue.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink">Email</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate/30 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/50 focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/20"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-ink">Password</label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate/30 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/50 focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/20"
            placeholder="••••••••"
          />
        </div>

        {error && (
          <p className="rounded-lg border border-rust/30 bg-rust/10 px-4 py-3 text-sm text-rust">{error}</p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-lg bg-leaf px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-forest disabled:opacity-60 cursor-pointer"
        >
          {isLoading ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate">
        New here?{" "}
        <Link href="/signup" className="font-medium text-leaf hover:underline">Create an account</Link>
      </p>
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}