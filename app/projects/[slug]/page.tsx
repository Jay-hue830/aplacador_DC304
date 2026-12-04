import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Demo delay from class: this keeps the loading screen visible for 2 seconds.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("This project could not be loaded. Please try again.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="flex min-h-[70vh] flex-col items-center p-10 text-center">
      <h1 className="text-4xl font-bold">{project.name}</h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
        {project.description}
      </p>
      <Link className="mt-8 underline" href="/projects">
        Back to Projects
      </Link>
    </main>
  );
}
