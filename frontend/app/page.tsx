import Link from "next/link";
import {
  BellRing,
  BookOpenCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Compass,
  MessageSquareText,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  UsersRound
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CategoryCard } from "@/components/category-card";
import { HeroDashboard } from "@/components/hero-dashboard";
import { JobCard } from "@/components/job-card";
import { SiteNav } from "@/components/site-nav";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { jobCategories, jobs } from "@/lib/jobs";

const features = [
  {
    title: "Daily Job Updates",
    body: "Fresh DevOps, cloud, AI/ML, software, and cybersecurity roles curated every day.",
    icon: BellRing
  },
  {
    title: "Verified Opportunities",
    body: "Each listing is shaped for quick scanning with skills, salary, location, and apply links.",
    icon: ShieldCheck
  },
  {
    title: "Instant Telegram Alerts",
    body: "Reach candidates where they already are with automatic Telegram channel posting.",
    icon: Send
  },
  {
    title: "Career Guidance",
    body: "Personalized direction for role selection, skill planning, and interview readiness.",
    icon: Compass
  },
  {
    title: "Mock Interviews",
    body: "Book domain-specific practice sessions and receive structured performance feedback.",
    icon: MessageSquareText
  },
  {
    title: "Mentorship Sessions",
    body: "Connect with mentors for resume reviews, roadmaps, salary talks, and prep strategy.",
    icon: UsersRound
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <SiteNav />

      <section className="relative">
        <div className="absolute inset-0 bg-radial-grid bg-[length:24px_24px] opacity-40" />
        <div className="absolute left-0 top-16 h-80 w-80 rounded-full bg-primaryBlue/20 blur-3xl" />
        <div className="absolute bottom-8 right-0 h-80 w-80 rounded-full bg-successGreen/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-16 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:pb-24 lg:pt-20">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-white/10 bg-white/10 px-3 py-2 text-sm font-semibold text-slate-200">
              <Sparkles className="h-4 w-4 text-successGreen" />
              Jobs, mentorship, and interviews in one career ecosystem
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-normal text-white sm:text-5xl lg:text-6xl">
              Find Your Next Tech Opportunity with JobsVilla
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Daily DevOps, Cloud, AI/ML, Software and Cybersecurity jobs, plus the guidance and interview practice to help you grow faster.
            </p>

            <div className="mt-8 flex max-w-2xl flex-col gap-3 rounded-lg border border-white/10 bg-white/10 p-2 shadow-glow sm:flex-row">
              <label className="flex min-h-12 flex-1 items-center gap-3 rounded-md bg-slate-950/60 px-4 text-slate-300">
                <Search className="h-5 w-5 text-primaryBlue" />
                <span className="sr-only">Search jobs</span>
                <input
                  className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                  placeholder="Search DevOps, AWS, React, Cybersecurity..."
                />
              </label>
              <Button asChild size="lg">
                <Link href="/jobs">
                  <BriefcaseBusiness className="h-5 w-5" />
                  Explore Jobs
                </Link>
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild variant="secondary" size="lg">
                <Link href={process.env.NEXT_PUBLIC_TELEGRAM_URL ?? "https://t.me/jobsvilla"}>
                  <Send className="h-5 w-5" />
                  Join Telegram
                </Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link href="/dashboard">
                  <BookOpenCheck className="h-5 w-5" />
                  View Dashboard
                </Link>
              </Button>
            </div>

            <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
              {[
                ["Daily", "job drops"],
                ["1:1", "mentorship"],
                ["AI-ready", "roadmaps"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-md border border-white/10 bg-white/5 p-3">
                  <p className="text-xl font-black text-white">{value}</p>
                  <p className="mt-1 text-xs text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <HeroDashboard />
        </div>
      </section>

      <section className="border-y border-white/10 bg-panel/75 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase text-successGreen">Platform modules</p>
              <h2 className="mt-2 text-3xl font-black text-white">Everything your early tech career needs</h2>
            </div>
            <p className="max-w-xl text-slate-400">
              Phase 1 focuses on tech jobs and Telegram automation, with mentorship and mock interviews already designed into the experience.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="group rounded-lg border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-primaryBlue/50 hover:bg-white/10 hover:shadow-glow"
              >
                <span className="grid h-11 w-11 place-items-center rounded-md bg-primaryBlue/20 text-primaryBlue transition group-hover:bg-successGreen/20 group-hover:text-successGreen">
                  <feature.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{feature.title}</h3>
                <p className="mt-2 leading-7 text-slate-400">{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase text-primaryBlue">Job categories</p>
              <h2 className="mt-2 text-3xl font-black text-white">Browse by domain</h2>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {jobCategories.map((category) => (
              <CategoryCard key={category.name} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-panel/75 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase text-successGreen">Latest jobs</p>
              <h2 className="mt-2 text-3xl font-black text-white">Fresh roles for your shortlist</h2>
            </div>
            <Button asChild variant="secondary">
              <Link href="/jobs">
                View all jobs
                <CheckCircle2 className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase text-primaryBlue">Success stories</p>
            <h2 className="mt-2 text-3xl font-black text-white">Career progress, in their own words</h2>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      <footer className="border-t border-white/10 bg-panel py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="text-lg font-black text-white">JobsVilla</p>
            <p className="mt-2 text-sm text-slate-400">Your gateway to tech careers.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-300">
            {["About", "Contact", "Telegram", "LinkedIn", "Privacy Policy", "Terms & Conditions"].map((item) => (
              <Link key={item} href="#" className="hover:text-white">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
