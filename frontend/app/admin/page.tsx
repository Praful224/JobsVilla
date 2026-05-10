import { BarChart3, Bot, BriefcaseBusiness, IndianRupee, Plus, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/site-nav";
import { jobs } from "@/lib/jobs";

const metrics = [
  { label: "Total jobs", value: "428", icon: BriefcaseBusiness },
  { label: "Users", value: "8,240", icon: UsersRound },
  { label: "Applications", value: "2,180", icon: BarChart3 },
  { label: "Revenue", value: "5.6L", icon: IndianRupee }
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-successGreen">Admin dashboard</p>
            <h1 className="mt-2 text-3xl font-black text-white">Manage JobsVilla operations</h1>
          </div>
          <Button>
            <Plus className="h-4 w-4" />
            Create job
          </Button>
        </div>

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

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <section className="rounded-lg border border-white/10 bg-panel p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-black text-white">Job management</h2>
              <span className="text-sm text-slate-400">Create/Edit/Delete jobs</span>
            </div>
            <div className="overflow-hidden rounded-lg border border-white/10">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead className="bg-white/10 text-slate-300">
                  <tr>
                    <th className="p-3 font-semibold">Role</th>
                    <th className="p-3 font-semibold">Company</th>
                    <th className="p-3 font-semibold">Location</th>
                    <th className="p-3 font-semibold">Telegram</th>
                    <th className="p-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {jobs.map((job) => (
                    <tr key={job.id} className="bg-white/5">
                      <td className="p-3 font-semibold text-white">{job.role}</td>
                      <td className="p-3 text-slate-300">{job.company}</td>
                      <td className="p-3 text-slate-300">{job.location}</td>
                      <td className="p-3 text-successGreen">Posted</td>
                      <td className="p-3">
                        <span className="rounded-md bg-successGreen/20 px-2 py-1 text-xs font-bold text-successGreen">
                          Active
                        </span>
                      </td>
                    </tr>
                  ))}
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
                <h2 className="text-xl font-black text-white">Telegram tracking</h2>
                <p className="text-sm text-slate-400">Auto-post pipeline health</p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {[
                ["Jobs posted today", "18"],
                ["Delivery success", "99.2%"],
                ["Queued posts", "3"]
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between rounded-md border border-white/10 bg-white/5 p-3">
                  <span className="text-sm text-slate-300">{label}</span>
                  <span className="font-black text-white">{value}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
