"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const stories = [
  {
    name: "Ananya R.",
    role: "Cloud Engineer",
    quote:
      "The Telegram alerts helped me apply early, and the roadmap made my interview prep feel structured."
  },
  {
    name: "Rahul S.",
    role: "DevOps Associate",
    quote:
      "JobsVilla made it easier to match roles with the skills I was building every week."
  },
  {
    name: "Megha K.",
    role: "Frontend Developer",
    quote:
      "The mock interview feedback gave me a practical list of improvements before my final round."
  }
];

export function TestimonialCarousel() {
  return (
    <div className="overflow-hidden">
      <motion.div
        animate={{ x: ["0%", "-38%", "0%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="flex w-max gap-4"
      >
        {[...stories, ...stories].map((story, index) => (
          <article
            key={`${story.name}-${index}`}
            className="glass-panel w-[320px] rounded-lg p-5 sm:w-[420px]"
          >
            <Quote className="h-7 w-7 text-successGreen" />
            <p className="mt-4 text-base leading-7 text-slate-200">{story.quote}</p>
            <div className="mt-5">
              <p className="font-bold text-white">{story.name}</p>
              <p className="text-sm text-slate-400">{story.role}</p>
            </div>
          </article>
        ))}
      </motion.div>
    </div>
  );
}
