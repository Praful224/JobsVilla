"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { JobCategory } from "@/types/job";

export function CategoryCard({ category }: { category: JobCategory }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group rounded-lg border border-white/10 bg-white/5 p-4 transition hover:border-primaryBlue/50 hover:bg-white/10 hover:shadow-glow"
    >
      <div className={`mb-5 h-12 w-12 rounded-md bg-gradient-to-br ${category.accent}`} />
      <div className="flex items-end justify-between gap-3">
        <div>
          <h3 className="font-bold text-white">{category.name}</h3>
          <p className="mt-1 text-sm text-slate-400">{category.count} open roles</p>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-md border border-white/10 text-slate-300 transition group-hover:border-primaryBlue group-hover:text-primaryBlue">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </motion.div>
  );
}
