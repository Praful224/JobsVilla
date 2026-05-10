"use client";

import { motion } from "framer-motion";
import { Bell, CalendarCheck, LineChart, ShieldCheck, Sparkles } from "lucide-react";

const metrics = [
  { label: "New jobs", value: "248", delta: "+18%" },
  { label: "Mentors", value: "64", delta: "+9%" },
  { label: "Mock slots", value: "37", delta: "+14%" }
];

const alerts = [
  { title: "DevOps Engineer", meta: "Infosys - Hyderabad - 2-4 yrs" },
  { title: "Cloud Platform Engineer", meta: "Zoho - Chennai - 1-3 yrs" },
  { title: "Frontend Engineer", meta: "Freshworks - Remote - 2-5 yrs" }
];

export function HeroDashboard() {
  return (
    <div className="relative min-h-[520px] w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="glass-panel absolute inset-x-0 top-8 rounded-lg p-4 shadow-glow sm:p-5"
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase text-successGreen">Live career console</p>
            <h2 className="mt-1 text-xl font-bold text-white">JobsVilla Dashboard</h2>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-md bg-primaryBlue/20 text-primaryBlue">
            <LineChart className="h-5 w-5" />
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-md border border-white/10 bg-white/5 p-3">
              <p className="text-xs text-slate-400">{metric.label}</p>
              <div className="mt-2 flex items-end justify-between gap-2">
                <span className="text-2xl font-black text-white">{metric.value}</span>
                <span className="text-xs font-semibold text-successGreen">{metric.delta}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-md border border-white/10 bg-slate-950/40 p-3">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-white">Recommended jobs</p>
              <ShieldCheck className="h-4 w-4 text-successGreen" />
            </div>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.title}
                  className="rounded-md border border-white/10 bg-white/5 p-3 transition hover:border-primaryBlue/40"
                >
                  <p className="text-sm font-semibold text-white">{alert.title}</p>
                  <p className="mt-1 text-xs text-slate-400">{alert.meta}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-md border border-white/10 bg-slate-950/40 p-3">
            <p className="text-sm font-semibold text-white">Career progress</p>
            <div className="mt-4 space-y-4">
              {["Resume review", "Mock interview", "Roadmap"].map((label, index) => (
                <div key={label}>
                  <div className="mb-2 flex justify-between text-xs text-slate-300">
                    <span>{label}</span>
                    <span>{index === 0 ? "82%" : index === 1 ? "54%" : "68%"}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-primaryBlue to-successGreen"
                      style={{ width: index === 0 ? "82%" : index === 1 ? "54%" : "68%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="glass-panel absolute right-2 top-0 hidden rounded-lg p-3 shadow-greenGlow sm:block"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-successGreen/20 text-successGreen">
            <Bell className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-bold text-white">Telegram alert sent</p>
            <p className="text-xs text-slate-400">DevOps batch - 8,240 users</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        className="glass-panel absolute bottom-6 left-0 rounded-lg p-3 shadow-glow"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primaryBlue/20 text-primaryBlue">
            <CalendarCheck className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-bold text-white">Mock interview booked</p>
            <p className="text-xs text-slate-400">Cloud interview - tomorrow</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ rotate: [0, 8, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-8 top-2 grid h-12 w-12 place-items-center rounded-md border border-white/10 bg-white/10 text-primaryBlue"
      >
        <Sparkles className="h-5 w-5" />
      </motion.div>
    </div>
  );
}
