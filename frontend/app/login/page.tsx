"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LockKeyhole, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { type AuthResponse, saveAuthSession } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    try {
      const session = await apiFetch<AuthResponse>("/auth/login", {
        method: "POST",
        auth: false,
        body: JSON.stringify({ email, password })
      });
      saveAuthSession(session);
      router.push(session.user.role === "admin" ? "/admin" : "/dashboard");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Login failed.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-background px-4 py-10">
      <div className="absolute inset-0 bg-radial-grid bg-[length:24px_24px] opacity-30" />
      <div className="absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-primaryBlue/20 blur-3xl" />

      <section className="glass-panel relative w-full max-w-md rounded-lg p-6 shadow-glow">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-gradient-to-br from-primaryBlue to-successGreen font-black text-white">
            JV
          </span>
          <span className="text-lg font-black text-white">JobsVilla</span>
        </Link>

        <p className="text-sm font-bold uppercase text-successGreen">Welcome back</p>
        <h1 className="mt-2 text-3xl font-black text-white">Login to your career dashboard</h1>

        <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
              <Mail className="h-4 w-4" />
              Email
            </span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-12 w-full rounded-md border border-white/10 bg-slate-950/60 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primaryBlue/40"
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
              <LockKeyhole className="h-4 w-4" />
              Password
            </span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="h-12 w-full rounded-md border border-white/10 bg-slate-950/60 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primaryBlue/40"
              placeholder="Enter password"
              required
            />
          </label>

          {message ? (
            <p className="rounded-md border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {message}
            </p>
          ) : null}

          <Button size="lg" className="w-full" disabled={isSubmitting}>
            <Sparkles className="h-5 w-5" />
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-400">
          New to JobsVilla?{" "}
          <Link href="/register" className="font-semibold text-primaryBlue hover:text-blue-300">
            Create an account
          </Link>
        </p>
      </section>
    </main>
  );
}
