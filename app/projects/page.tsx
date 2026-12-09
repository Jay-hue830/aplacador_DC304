<<<<<<< HEAD
import Link from "next/link";
import type { Metadata } from "next";
=======
>>>>>>> bdb4925 (SEARCHABLE PROJECTS PAGE)
import { projects } from "@/lib/projects";
import ProjectSearch from "@/app/components/ProjectSearch";

export const metadata: Metadata = {
  title: "Projects | Jaycel Aplacador",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-16">
      <div className="mb-12">
        <p className="mb-3 font-semibold uppercase tracking-widest text-blue-400">
          My Portfolio
        </p>

        <h1 className="mb-4 text-4xl font-bold md:text-5xl">My Projects</h1>

        <p className="max-w-2xl text-lg leading-relaxed text-gray-400">
          Here are some projects that showcase my creativity, knowledge, and
          programming skills.
        </p>
      </div>

      <ProjectSearch projects={projects} />
    </main>
  );
}
