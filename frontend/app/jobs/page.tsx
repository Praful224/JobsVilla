"use client";

import { useMemo, useState } from "react";
import { Filter, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { JobCard } from "@/components/job-card";
import { SiteNav } from "@/components/site-nav";
import { jobs } from "@/lib/jobs";

const skills = ["All skills", "AWS", "Docker", "Kubernetes", "React", "TypeScript", "SIEM", "Terraform"];
const modes = ["All modes", "Remote", "Hybrid", "Onsite"];
const experience = ["Any experience", "0-2 years", "1-3 years", "2-4 years", "2-5 years"];

export default function JobsPage() {
  const [query, setQuery] = useState("");
  const [skill, setSkill] = useState("All skills");
  const [mode, setMode] = useState("All modes");
  const [exp, setExp] = useState("Any experience");

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const text = `${job.role} ${job.company} ${job.location} ${job.skills.join(" ")}`.toLowerCase();
      const matchesQuery = text.includes(query.toLowerCase());
      const matchesSkill = skill === "All skills" || job.skills.includes(skill);
      const matchesMode = mode === "All modes" || job.workMode === mode;
      const matchesExperience = exp === "Any experience" || job.experience === exp;

      return matchesQuery && matchesSkill && matchesMode && matchesExperience;
    });
  }, [query, skill, mode, exp]);

  return (
    <main className="min-h-screen bg-background">
      <SiteNav />
      <section className="border-b border-white/10 bg-panel/75">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase text-successGreen">Jobs marketplace</p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="text-4xl font-black text-white">Find verified tech jobs</h1>
              <p className="mt-3 max-w-2xl text-slate-400">
                Search, filter, save, and apply to curated roles across DevOps, cloud, frontend, backend, AI/ML, data, and cybersecurity.
              </p>
            </div>
            <div className="rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
              {filteredJobs.length} roles available
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[290px_1fr] lg:px-8">
        <aside className="h-fit rounded-lg border border-white/10 bg-panel p-4">
          <div className="mb-5 flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-primaryBlue" />
            <h2 className="font-bold text-white">Filters</h2>
          </div>

          <div className="space-y-4">
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
                <Search className="h-4 w-4" />
                Search jobs
              </span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-11 w-full rounded-md border border-white/10 bg-slate-950/60 px-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primaryBlue/40"
                placeholder="Role, company, skill"
              />
            </label>

            <FilterSelect label="Skill" value={skill} onChange={setSkill} options={skills} />
            <FilterSelect label="Experience" value={exp} onChange={setExp} options={experience} />
            <FilterSelect label="Remote/Onsite" value={mode} onChange={setMode} options={modes} />

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
                <MapPin className="h-4 w-4" />
                Location
              </span>
              <input
                className="h-11 w-full rounded-md border border-white/10 bg-slate-950/60 px-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primaryBlue/40"
                placeholder="Remote, Bengaluru, Hyderabad"
              />
            </label>
          </div>
        </aside>

        <div>
          <div className="mb-5 flex flex-col justify-between gap-3 rounded-lg border border-white/10 bg-white/5 p-3 sm:flex-row sm:items-center">
            <p className="text-sm text-slate-300">Sorted by newest postings</p>
            <select className="h-10 rounded-md border border-white/10 bg-slate-950 px-3 text-sm text-white">
              <option>Newest first</option>
              <option>Salary high to low</option>
              <option>Experience low to high</option>
            </select>
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                className="grid h-10 w-10 place-items-center rounded-md border border-white/10 text-sm font-bold text-slate-300 hover:border-primaryBlue hover:text-white"
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-300">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-md border border-white/10 bg-slate-950/60 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primaryBlue/40"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
