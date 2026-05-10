"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BriefcaseBusiness, GraduationCap, Mail, ShieldCheck, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { type AuthResponse, type AuthRole, saveAuthSession } from "@/lib/auth";

const roles: Array<{
  value: AuthRole;
  title: string;
  body: string;
  icon: typeof BriefcaseBusiness;
}> = [
  {
    value: "candidate",
    title: "Candidate",
    body: "Find jobs, book sessions, and track progress.",
    icon: BriefcaseBusiness
  },
  {
    value: "mentor",
    title: "Mentor",
    body: "Offer guidance, reviews, and interviews.",
    icon: GraduationCap
  },
  {
    value: "admin",
    title: "Admin",
    body: "Post jobs and manage the platform during development.",
    icon: ShieldCheck
  }
];

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<AuthRole>("candidate");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    try {
      const session = await apiFetch<AuthResponse>("/auth/register", {
        method: "POST",
        auth: false,
        body: JSON.stringify({ name, email, password, role })
      });
      saveAuthSession(session);
      router.push(session.user.role === "admin" ? "/admin" : "/dashboard");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Registration failed.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-background px-4 py-10">
      <div className="absolute inset-0 bg-radial-grid bg-[length:24px_24px] opacity-30" />
      <section className="glass-panel relative w-full max-w-2xl rounded-lg p-6 shadow-glow">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-gradient-to-br from-primaryBlue to-successGreen font-black text-white">
            JV
          </span>
          <span className="text-lg font-black text-white">JobsVilla</span>
        </Link>

        <p className="text-sm font-bold uppercase text-successGreen">Join the ecosystem</p>
        <h1 className="mt-2 text-3xl font-black text-white">Create your account</h1>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {roles.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setRole(item.value)}
              className={`rounded-lg border p-4 text-left transition ${
                role === item.value
                  ? "border-primaryBlue/50 bg-primaryBlue/10"
                  : "border-white/10 bg-white/5 hover:border-successGreen/50"
              }`}
            >
              <item.icon className={role === item.value ? "h-6 w-6 text-primaryBlue" : "h-6 w-6 text-successGreen"} />
              <p className="mt-3 font-bold text-white">{item.title}</p>
              <p className="mt-1 text-sm text-slate-400">{item.body}</p>
            </button>
          ))}
        </div>

        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
              <UserRound className="h-4 w-4" />
              Name
            </span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="h-12 w-full rounded-md border border-white/10 bg-slate-950/60 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primaryBlue/40"
              required
            />
          </label>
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
              required
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-2 block text-sm font-semibold text-slate-300">Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="h-12 w-full rounded-md border border-white/10 bg-slate-950/60 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primaryBlue/40"
              minLength={8}
              required
            />
          </label>

          {message ? (
            <p className="rounded-md border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200 sm:col-span-2">
              {message}
            </p>
          ) : null}

          <Button size="lg" className="sm:col-span-2" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Create account"}
          </Button>
        </form>
      </section>
    </main>
  );
}
