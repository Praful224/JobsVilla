import {
  Bell,
  Bookmark,
  CalendarCheck,
  LayoutDashboard,
  MessageSquareText,
  Settings,
  Target,
  UserRound
} from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { jobs } from "@/lib/jobs";

const sidebar = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Saved Jobs", icon: Bookmark },
  { label: "Applications", icon: Target },
  { label: "Mentorship", icon: UserRound },
  { label: "Mock Interviews", icon: MessageSquareText },
  { label: "Notifications", icon: Bell },
  { label: "Settings", icon: Settings }
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="h-fit rounded-lg border border-white/10 bg-panel p-3">
          {sidebar.map((item, index) => (
            <button
              key={item.label}
              className={`mb-1 flex h-11 w-full items-center gap-3 rounded-md px-3 text-sm font-semibold transition ${
                index === 0 ? "bg-primaryBlue text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </aside>

        <div className="space-y-6">
          <div>
            <p className="text-sm font-bold uppercase text-successGreen">Candidate dashboard</p>
            <h1 className="mt-2 text-3xl font-black text-white">Good evening, Praveen</h1>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            {[
              ["Recommended jobs", "24"],
              ["Applications", "8"],
              ["Upcoming sessions", "2"],
              ["Unread alerts", "13"]
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-white/10 bg-panel p-4">
                <p className="text-sm text-slate-400">{label}</p>
                <p className="mt-3 text-3xl font-black text-white">{value}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
            <section className="rounded-lg border border-white/10 bg-panel p-5">
              <h2 className="text-xl font-black text-white">Recommended jobs</h2>
              <div className="mt-4 space-y-3">
                {jobs.slice(0, 3).map((job) => (
                  <article key={job.id} className="flex flex-col gap-3 rounded-md border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-bold text-white">{job.role}</p>
                      <p className="mt-1 text-sm text-slate-400">{job.company} - {job.location} - {job.experience}</p>
                    </div>
                    <span className="rounded-md bg-successGreen/20 px-3 py-1 text-sm font-semibold text-successGreen">
                      {job.postedAt}
                    </span>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-white/10 bg-panel p-5">
              <h2 className="text-xl font-black text-white">Career progress</h2>
              <div className="mt-5 space-y-5">
                {[
                  ["Profile readiness", "78%"],
                  ["Interview prep", "54%"],
                  ["Cloud roadmap", "68%"]
                ].map(([label, value]) => (
                  <div key={label}>
                    <div className="mb-2 flex justify-between text-sm text-slate-300">
                      <span>{label}</span>
                      <span>{value}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div className="h-2 rounded-full bg-gradient-to-r from-primaryBlue to-successGreen" style={{ width: value }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="rounded-lg border border-white/10 bg-panel p-5">
            <h2 className="text-xl font-black text-white">Upcoming sessions</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {["Resume Review with DevOps Mentor", "System Design Mock Interview"].map((title) => (
                <article key={title} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/5 p-4">
                  <span className="grid h-10 w-10 place-items-center rounded-md bg-primaryBlue/20 text-primaryBlue">
                    <CalendarCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-bold text-white">{title}</p>
                    <p className="mt-1 text-sm text-slate-400">Tomorrow, 7:00 PM</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
