import Link from "next/link";
import { notFound } from "next/navigation";
import FavoriteButton from "@/app/components/FavoriteButton";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "broken") {
    throw new Error("This project page is broken for the error screen demo.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  // Demo delay so the project loading screen can be seen.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-6 py-16">
      <p className="mb-3 font-semibold uppercase tracking-widest text-blue-400">
        Project
      </p>
      <h1 className="mb-6 text-4xl font-bold md:text-5xl">{project.name}</h1>
      <p className="mb-10 text-lg leading-relaxed text-gray-400">
        {project.description}
      </p>
<<<<<<< HEAD
      <div className="mb-10 flex flex-wrap items-center gap-4">
        <FavoriteButton />
        <Link
          href="/projects"
          className="inline-flex shrink-0 whitespace-nowrap font-semibold text-blue-400 hover:text-blue-300"
        >
          Back to all projects
        </Link>
      </div>
=======
      <FavoriteButton projectName={project.name} />
      <Link className="mt-8 underline" href="/projects">
        Back to Projects
      </Link>
>>>>>>> bdb4925 (SEARCHABLE PROJECTS PAGE)
    </main>
  );
}
