export type Job = {
  id: string;
  company: string;
  role: string;
  logo: string;
  skills: string[];
  location: string;
  workMode: "Remote" | "Hybrid" | "Onsite";
  experience: string;
  salary: string;
  applyLink: string;
  postedAt: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
};

export type JobCategory = {
  name: string;
  count: number;
  accent: string;
};
