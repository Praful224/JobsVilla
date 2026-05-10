import Link from "next/link";
import { BriefcaseBusiness, GraduationCap, Mail, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-4 py-10">
      <div className="absolute inset-0 bg-radial-grid bg-[length:24px_24px] opacity-30" />
      <section className="glass-panel relative w-full max-w-xl rounded-lg p-6 shadow-glow">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-gradient-to-br from-primaryBlue to-successGreen font-black text-white">
            JV
          </span>
          <span className="text-lg font-black text-white">JobsVilla</span>
        </Link>

        <p className="text-sm font-bold uppercase text-successGreen">Join the ecosystem</p>
        <h1 className="mt-2 text-3xl font-black text-white">Create your account</h1>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button className="rounded-lg border border-primaryBlue/40 bg-primaryBlue/10 p-4 text-left">
            <BriefcaseBusiness className="h-6 w-6 text-primaryBlue" />
            <p className="mt-3 font-bold text-white">Candidate</p>
            <p className="mt-1 text-sm text-slate-400">Find jobs, book sessions, and track progress.</p>
          </button>
          <button className="rounded-lg border border-white/10 bg-white/5 p-4 text-left hover:border-successGreen/50">
            <GraduationCap className="h-6 w-6 text-successGreen" />
            <p className="mt-3 font-bold text-white">Mentor</p>
            <p className="mt-1 text-sm text-slate-400">Offer guidance, reviews, and interviews.</p>
          </button>
        </div>

        <form className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
              <UserRound className="h-4 w-4" />
              Name
            </span>
            <input className="h-12 w-full rounded-md border border-white/10 bg-slate-950/60 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primaryBlue/40" />
          </label>
          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
              <Mail className="h-4 w-4" />
              Email
            </span>
            <input type="email" className="h-12 w-full rounded-md border border-white/10 bg-slate-950/60 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primaryBlue/40" />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-2 block text-sm font-semibold text-slate-300">Password</span>
            <input type="password" className="h-12 w-full rounded-md border border-white/10 bg-slate-950/60 px-3 text-white focus:outline-none focus:ring-2 focus:ring-primaryBlue/40" />
          </label>
          <Button size="lg" className="sm:col-span-2">
            Create account
          </Button>
        </form>
      </section>
    </main>
  );
}
