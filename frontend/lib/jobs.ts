import type { Job, JobCategory } from "@/types/job";

export const jobCategories: JobCategory[] = [
  { name: "DevOps", count: 128, accent: "from-blue-500 to-cyan-400" },
  { name: "Cloud", count: 96, accent: "from-emerald-500 to-teal-300" },
  { name: "AI/ML", count: 74, accent: "from-fuchsia-500 to-sky-400" },
  { name: "Backend", count: 142, accent: "from-indigo-500 to-blue-400" },
  { name: "Frontend", count: 119, accent: "from-rose-500 to-orange-300" },
  { name: "Cybersecurity", count: 61, accent: "from-lime-400 to-emerald-500" },
  { name: "Data Engineering", count: 83, accent: "from-amber-400 to-blue-500" }
];

export const jobs: Job[] = [
  {
    id: "devops-engineer-infosys",
    company: "Infosys",
    role: "DevOps Engineer",
    logo: "IN",
    skills: ["Docker", "Kubernetes", "AWS", "CI/CD"],
    location: "Hyderabad",
    workMode: "Hybrid",
    experience: "2-4 years",
    salary: "12-18 LPA",
    applyLink: "https://www.infosys.com/careers/",
    postedAt: "Today",
    description:
      "Own cloud deployment pipelines, automate infrastructure releases, and improve observability for production systems.",
    responsibilities: [
      "Build reusable CI/CD workflows for application teams.",
      "Maintain Kubernetes workloads, container registries, and cloud infrastructure.",
      "Partner with engineering teams on incident response and release readiness."
    ],
    requirements: [
      "Hands-on experience with Docker, Kubernetes, and AWS.",
      "Strong scripting fundamentals in Python, Bash, or similar.",
      "Understanding of monitoring, logs, and secure release practices."
    ]
  },
  {
    id: "cloud-platform-engineer-zoho",
    company: "Zoho",
    role: "Cloud Platform Engineer",
    logo: "ZO",
    skills: ["GCP", "Terraform", "Linux", "Networking"],
    location: "Chennai",
    workMode: "Onsite",
    experience: "1-3 years",
    salary: "10-16 LPA",
    applyLink: "https://www.zoho.com/careers/",
    postedAt: "1 day ago",
    description:
      "Design resilient cloud foundations for internal products with a focus on automation, reliability, and cost visibility.",
    responsibilities: [
      "Create infrastructure modules and service templates.",
      "Monitor availability, latency, and resource usage across environments.",
      "Improve cloud security posture with platform standards."
    ],
    requirements: [
      "Experience with Terraform or another infrastructure as code tool.",
      "Comfortable with Linux administration and cloud networking.",
      "Ability to document platform patterns for engineering teams."
    ]
  },
  {
    id: "frontend-engineer-freshworks",
    company: "Freshworks",
    role: "Frontend Engineer",
    logo: "FW",
    skills: ["React", "TypeScript", "Next.js", "Tailwind"],
    location: "Bengaluru",
    workMode: "Remote",
    experience: "2-5 years",
    salary: "18-28 LPA",
    applyLink: "https://www.freshworks.com/company/careers/",
    postedAt: "2 days ago",
    description:
      "Build polished customer workflows for a SaaS product suite using modern React patterns and design system components.",
    responsibilities: [
      "Ship accessible product UI with predictable state management.",
      "Collaborate with product and design on dashboards and reporting views.",
      "Improve performance, bundle health, and frontend quality gates."
    ],
    requirements: [
      "Strong React and TypeScript experience.",
      "Good eye for interaction details and responsive layouts.",
      "Familiarity with API integration and frontend testing."
    ]
  },
  {
    id: "security-analyst-tcs",
    company: "TCS",
    role: "Cybersecurity Analyst",
    logo: "TC",
    skills: ["SIEM", "SOC", "Threat Hunting", "Python"],
    location: "Pune",
    workMode: "Hybrid",
    experience: "0-2 years",
    salary: "7-12 LPA",
    applyLink: "https://www.tcs.com/careers",
    postedAt: "3 days ago",
    description:
      "Support SOC operations, investigate alerts, and help build detection playbooks for enterprise security programs.",
    responsibilities: [
      "Analyze alerts from SIEM and endpoint tools.",
      "Document incidents, evidence, and remediation actions.",
      "Automate repetitive analysis workflows where practical."
    ],
    requirements: [
      "Understanding of networking, operating systems, and common attacks.",
      "Exposure to SIEM tools or security labs.",
      "Clear written communication for incident notes."
    ]
  }
];

export function findJobById(id: string) {
  return jobs.find((job) => job.id === id);
}
