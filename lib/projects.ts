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
