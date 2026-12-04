
export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: readonly Project[] = [
  {
    slug: "personal-portfolio",
    name: "Personal Portfolio",
    description:
      "A portfolio website for introducing myself and sharing the work I create while learning web development.",
  },
  {
    slug: "study-planner",
    name: "Study Planner",
    description:
      "A simple planner concept for organizing class assignments, study sessions, and deadlines in one place.",
  },
  {
    slug: "campus-event-guide",
    name: "Campus Event Guide",
    description:
      "A student-focused guide concept for finding campus activities and keeping track of upcoming events.",
  },
];

