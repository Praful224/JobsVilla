import Link from "next/link";
import { notFound } from "next/navigation";
import { Bookmark, BriefcaseBusiness, MapPin, Send, Share2, WalletCards, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/site-nav";
import { findJobById, jobs } from "@/lib/jobs";

export function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

export default function JobDetailsPage({ params }: { params: { id: string } }) {
  const job = findJobById(params.id);

  if (!job) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background">
      <SiteNav />
      <section className="border-b border-white/10 bg-panel/75">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-md bg-white text-lg font-black text-background">
                {job.logo}
              </span>
              <div>
                <p className="text-sm font-semibold text-successGreen">{job.company}</p>
                <h1 className="mt-1 text-3xl font-black text-white">{job.role}</h1>
              </div>
            </div>
            <div className="flex gap-2">
              <Button asChild>
                <Link href={job.applyLink}>
                  <Send className="h-4 w-4" />
                  Apply now
                </Link>
              </Button>
              <Button variant="secondary">
                <Bookmark className="h-4 w-4" />
                Save
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
        <article className="space-y-6">
          <section className="rounded-lg border border-white/10 bg-panel p-6">
            <h2 className="text-xl font-black text-white">Job description</h2>
            <p className="mt-4 leading-8 text-slate-300">{job.description}</p>
          </section>

          <InfoList title="Responsibilities" items={job.responsibilities} />
          <InfoList title="Requirements" items={job.requirements} />

          <section className="rounded-lg border border-white/10 bg-panel p-6">
            <h2 className="text-xl font-black text-white">Skills required</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span key={skill} className="rounded-md border border-primaryBlue/30 bg-primaryBlue/10 px-3 py-1.5 text-sm text-blue-100">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        </article>

        <aside className="h-fit rounded-lg border border-white/10 bg-panel p-5 lg:sticky lg:top-24">
          <Button asChild size="lg" className="w-full">
            <Link href={job.applyLink}>
              <Send className="h-5 w-5" />
              Apply button
            </Link>
          </Button>

          <dl className="mt-5 space-y-4">
            <Detail icon={WalletCards} label="Salary" value={job.salary} />
            <Detail icon={BriefcaseBusiness} label="Experience" value={job.experience} />
            <Detail icon={MapPin} label="Location" value={`${job.location} - ${job.workMode}`} />
          </dl>

          <div className="mt-5 grid grid-cols-2 gap-2">
            <Button variant="secondary">
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <Button variant="secondary">
              <Bookmark className="h-4 w-4" />
              Save
            </Button>
          </div>
        </aside>
      </section>
    </main>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-lg border border-white/10 bg-panel p-6">
      <h2 className="text-xl font-black text-white">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-7 text-slate-300">
            <span className="mt-2 h-2 w-2 rounded-full bg-successGreen" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Detail({
  icon: Icon,
  label,
  value
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3">
      <span className="grid h-10 w-10 place-items-center rounded-md bg-primaryBlue/20 text-primaryBlue">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <dt className="text-xs text-slate-500">{label}</dt>
        <dd className="mt-1 text-sm font-bold text-white">{value}</dd>
      </div>
    </div>
  );
}
