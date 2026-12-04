import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

<<<<<<< HEAD
  if (slug === "broken") {
    throw new Error("This project page is broken for the error screen demo.");
=======
  // Demo delay from class: this keeps the loading screen visible for 2 seconds.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("This project could not be loaded. Please try again.");
>>>>>>> origin/main
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

<<<<<<< HEAD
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
      <Link
        href="/projects"
        className="font-semibold text-blue-400 hover:text-blue-300"
      >
        Back to all projects
=======
  return (
    <main className="flex min-h-[70vh] flex-col items-center p-10 text-center">
      <h1 className="text-4xl font-bold">{project.name}</h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
        {project.description}
      </p>
      <Link className="mt-8 underline" href="/projects">
        Back to Projects
>>>>>>> origin/main
      </Link>
    </main>
  );
}
