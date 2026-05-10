"use client";

import Link from "next/link";
import { Bookmark, ExternalLink, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import type { Job } from "@/types/job";
import { Button } from "@/components/ui/button";

export function JobCard({ job }: { job: Job }) {
  return (
    <motion.article
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="glass-panel flex h-full min-w-[310px] flex-col rounded-lg p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-white text-sm font-black text-background">
            {job.logo}
          </span>
          <div>
            <h3 className="text-base font-bold text-white">{job.role}</h3>
            <p className="mt-1 text-sm text-slate-400">{job.company}</p>
          </div>
        </div>
        <button className="grid h-9 w-9 place-items-center rounded-md border border-white/10 text-slate-300 transition hover:border-primaryBlue hover:text-primaryBlue">
          <Bookmark className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {job.skills.slice(0, 4).map((skill) => (
          <span key={skill} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200">
            {skill}
          </span>
        ))}
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-xs text-slate-500">Experience</dt>
          <dd className="mt-1 font-semibold text-slate-100">{job.experience}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Salary</dt>
          <dd className="mt-1 font-semibold text-slate-100">{job.salary}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Location</dt>
          <dd className="mt-1 font-semibold text-slate-100">{job.location}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Mode</dt>
          <dd className="mt-1 font-semibold text-slate-100">{job.workMode}</dd>
        </div>
      </dl>

      <div className="mt-5 flex items-center gap-2">
        <Button asChild className="flex-1">
          <Link href={`/jobs/${job.id}`}>
            <ExternalLink className="h-4 w-4" />
            Apply
          </Link>
        </Button>
        <button className="grid h-11 w-11 place-items-center rounded-md border border-white/10 text-slate-300 transition hover:border-successGreen hover:text-successGreen">
          <Share2 className="h-4 w-4" />
        </button>
      </div>
    </motion.article>
  );
}
