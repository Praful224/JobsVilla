import type { BackendJob, Job } from "@/types/job";

export function mapBackendJob(job: BackendJob): Job {
  return {
    id: String(job.id),
    company: job.company,
    role: job.role,
    logo: job.company.slice(0, 2).toUpperCase(),
    skills: job.skills,
    location: job.location,
    workMode: normalizeWorkMode(job.work_mode),
    experience: job.experience,
    salary: job.salary,
    applyLink: job.apply_link,
    postedAt: formatPostedAt(job.created_at),
    description: job.description,
    responsibilities: [
      "Collaborate with product and engineering teams to deliver reliable outcomes.",
      "Document implementation details, ownership, and release notes clearly.",
      "Improve day-to-day workflows through automation, monitoring, and feedback."
    ],
    requirements: [
      `Hands-on experience with ${job.skills.slice(0, 3).join(", ") || "the listed skills"}.`,
      `Comfortable working in a ${job.work_mode.toLowerCase()} setup.`,
      "Strong communication and ownership mindset."
    ]
  };
}

function normalizeWorkMode(value: string): Job["workMode"] {
  if (value === "Hybrid" || value === "Onsite" || value === "Remote") {
    return value;
  }

  return "Remote";
}

function formatPostedAt(value: string) {
  const created = new Date(value);
  if (Number.isNaN(created.getTime())) {
    return "Recently";
  }

  const diffMs = Date.now() - created.getTime();
  const diffDays = Math.floor(diffMs / 86_400_000);

  if (diffDays <= 0) {
    return "Today";
  }
  if (diffDays === 1) {
    return "1 day ago";
  }
  return `${diffDays} days ago`;
}
