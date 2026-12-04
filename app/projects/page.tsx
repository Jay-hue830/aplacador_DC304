import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = { title: "Projects | Jaycel Aplacador" };

export default function ProjectsPage() {
	return (
		<main className="flex min-h-screen flex-col items-center p-10">
			<h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
				Projects
			</h1>

			<section className="mt-8 grid w-full max-w-4xl gap-6 md:grid-cols-3">
				{projects.map((project) => (
					<article
						key={project.slug}
						className="rounded-lg border border-gray-200 p-6 shadow-sm dark:border-gray-700"
					>
						<h2 className="text-2xl font-semibold">
							<Link href={`/projects/${project.slug}`}>{project.name}</Link>
						</h2>
						<p className="mt-3 text-gray-600 dark:text-gray-400">
							{project.description}
						</p>
					</article>
				))}
			</section>
		</main>
	);
}
