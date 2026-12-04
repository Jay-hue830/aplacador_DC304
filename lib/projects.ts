<<<<<<< HEAD
export const projects = [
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
] as const;
=======
export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "portfolio-website",
    name: "Portfolio Website",
    description:
      "A responsive personal website that showcases my background, skills, and development work.",
  },
  {
    slug: "task-manager",
    name: "Task Manager",
    description:
      "A simple application for creating tasks, organizing priorities, and tracking daily progress.",
  },
  {
    slug: "weather-dashboard",
    name: "Weather Dashboard",
    description:
      "A dashboard that displays current weather details and forecasts for selected cities.",
  },
];
>>>>>>> origin/main
