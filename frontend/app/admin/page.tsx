"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BarChart3, Bot, BriefcaseBusiness, IndianRupee, Plus, RefreshCcw, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/site-nav";
import { apiFetch } from "@/lib/api";
import { getAuthUser } from "@/lib/auth";
import type { BackendJob } from "@/types/job";

type JobForm = {
  company: string;
  role: string;
  description: string;
  skills: string;
  location: string;
  experience: string;
  salary: string;
  apply_link: string;
  work_mode: "Remote" | "Hybrid" | "Onsite";
};

const initialForm: JobForm = {
  company: "",
  role: "",
  description: "",
  skills: "",
  location: "",
  experience: "",
  salary: "",
  apply_link: "",
  work_mode: "Remote"
};

export default function AdminPage() {
  const [jobs, setJobs] = useState<BackendJob[]>([]);
  const [form, setForm] = useState<JobForm>(initialForm);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const metrics = useMemo(
    () => [
      { label: "Total jobs", value: String(jobs.length), icon: BriefcaseBusiness },
      { label: "Users", value: "Dev", icon: UsersRound },
      { label: "Applications", value: "Soon", icon: BarChart3 },
      { label: "Revenue", value: "Soon", icon: IndianRupee }
    ],
    [jobs.length]
  );

  async function loadJobs() {
    setIsLoading(true);
    try {
      const response = await apiFetch<BackendJob[]>("/jobs", { cache: "no-store" });
      setJobs(response);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not load jobs.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    const user = getAuthUser();
    setIsAdmin(user?.role === "admin");
    void loadJobs();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    try {
      const created = await apiFetch<BackendJob>("/jobs", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          skills: form.skills
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean)
        })
      });
      setJobs((current) => [created, ...current]);
      setForm(initialForm);
      setMessage("Job posted successfully. It is now visible on the jobs page.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not create job.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function updateForm<K extends keyof JobForm>(key: K, value: JobForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <main className="min-h-screen bg-background">
      <SiteNav />
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-successGreen">Admin dashboard</p>
            <h1 className="mt-2 text-3xl font-black text-white">Manage JobsVilla operations</h1>
          </div>
          <Button asChild variant="secondary">
            <Link href="/jobs">
              <RefreshCcw className="h-4 w-4" />
              View jobs page
            </Link>
          </Button>
        </div>

        {!isAdmin ? (
          <div className="mb-6 rounded-lg border border-amber-300/30 bg-amber-400/10 p-4 text-sm text-amber-100">
            Login or register with the Admin role before posting jobs. The form will return a 401/403 until an admin JWT is saved.
          </div>
        ) : null}

        {message ? (
          <div className="mb-6 rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
            {message}
          </div>
        ) : null}

        <div className="grid gap-4 md:grid-cols-4">
          {metrics.map((metric) => (
            <article key={metric.label} className="rounded-lg border border-white/10 bg-panel p-4">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-primaryBlue/20 text-primaryBlue">
                <metric.icon className="h-5 w-5" />
              </span>
              <p className="mt-5 text-sm text-slate-400">{metric.label}</p>
              <p className="mt-2 text-3xl font-black text-white">{metric.value}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_420px]">
          <section className="rounded-lg border border-white/10 bg-panel p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-black text-white">Job management</h2>
              <button
                onClick={() => void loadJobs()}
                className="inline-flex h-9 items-center gap-2 rounded-md border border-white/10 px-3 text-sm font-semibold text-slate-200 hover:border-primaryBlue"
              >
                <RefreshCcw className="h-4 w-4" />
                Refresh
              </button>
            </div>
            <div className="overflow-hidden rounded-lg border border-white/10">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead className="bg-white/10 text-slate-300">
                  <tr>
                    <th className="p-3 font-semibold">Role</th>
                    <th className="p-3 font-semibold">Company</th>
                    <th className="p-3 font-semibold">Location</th>
                    <th className="p-3 font-semibold">Mode</th>
                    <th className="p-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {jobs.map((job) => (
                    <tr key={job.id} className="bg-white/5">
                      <td className="p-3 font-semibold text-white">{job.role}</td>
                      <td className="p-3 text-slate-300">{job.company}</td>
                      <td className="p-3 text-slate-300">{job.location}</td>
                      <td className="p-3 text-slate-300">{job.work_mode}</td>
                      <td className="p-3">
                        <span className="rounded-md bg-successGreen/20 px-2 py-1 text-xs font-bold text-successGreen">
                          Active
                        </span>
                      </td>
                    </tr>
                  ))}
                  {!isLoading && jobs.length === 0 ? (
                    <tr className="bg-white/5">
                      <td className="p-4 text-slate-400" colSpan={5}>
                        No jobs have been posted yet.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-lg border border-white/10 bg-panel p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-md bg-successGreen/20 text-successGreen">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-black text-white">Create job</h2>
                <p className="text-sm text-slate-400">Posts to PostgreSQL and triggers Telegram when configured.</p>
              </div>
            </div>

            <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
              <TextInput label="Company" value={form.company} onChange={(value) => updateForm("company", value)} />
              <TextInput label="Role" value={form.role} onChange={(value) => updateForm("role", value)} />
              <TextInput label="Skills" value={form.skills} onChange={(value) => updateForm("skills", value)} placeholder="Docker, Kubernetes, AWS" />
              <div className="grid gap-3 sm:grid-cols-2">
                <TextInput label="Location" value={form.location} onChange={(value) => updateForm("location", value)} />
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-300">Work mode</span>
                  <select
                    value={form.work_mode}
                    onChange={(event) => updateForm("work_mode", event.target.value as JobForm["work_mode"])}
                    className="h-11 w-full rounded-md border border-white/10 bg-slate-950/60 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primaryBlue/40"
                  >
                    <option>Remote</option>
                    <option>Hybrid</option>
                    <option>Onsite</option>
                  </select>
                </label>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <TextInput label="Experience" value={form.experience} onChange={(value) => updateForm("experience", value)} placeholder="2-4 years" />
                <TextInput label="Salary" value={form.salary} onChange={(value) => updateForm("salary", value)} placeholder="12-18 LPA" />
              </div>
              <TextInput label="Apply link" value={form.apply_link} onChange={(value) => updateForm("apply_link", value)} placeholder="https://company.com/careers" />
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-300">Description</span>
                <textarea
                  value={form.description}
                  onChange={(event) => updateForm("description", event.target.value)}
                  className="min-h-28 w-full rounded-md border border-white/10 bg-slate-950/60 px-3 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primaryBlue/40"
                  required
                />
              </label>
              <Button className="w-full" disabled={isSubmitting || !isAdmin}>
                <Plus className="h-4 w-4" />
                {isSubmitting ? "Posting job..." : "Post job"}
              </Button>
            </form>
          </section>
        </div>
      </section>
    </main>
  );
}

function TextInput({
  label,
  value,
  onChange,
  placeholder
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-300">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-md border border-white/10 bg-slate-950/60 px-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primaryBlue/40"
        required
      />
    </label>
  );
}
