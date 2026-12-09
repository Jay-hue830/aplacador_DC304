"use client";

import Link from "next/link";
import { useState } from "react";

export type SearchProject = {
  slug: string;
  name: string;
  description: string;
};

export default function ProjectSearch({ projects }: { projects: SearchProject[] }) {
  const [query, setQuery] = useState("");

  const filteredProjects = projects.filter((project) => {
    const searchableText = `${project.name} ${project.description}`.toLowerCase();
    return searchableText.includes(query.toLowerCase().trim());
  });

  return (
    <div>
      <label htmlFor="project-search" className="mb-2 block font-semibold">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by name or description..."
        className="mb-8 w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white outline-none transition focus:border-blue-500"
      />

      {filteredProjects.length === 0 ? (
        <p className="rounded-xl border border-gray-700 bg-gray-900 p-6 text-gray-400">
          No projects found.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="rounded-2xl border border-gray-700 bg-gray-900 p-7 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-blue-500/10"
            >
              <h2 className="mb-4 text-2xl font-bold text-white">
                {project.name}
              </h2>
              <p className="leading-relaxed text-gray-400">
                {project.description}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
