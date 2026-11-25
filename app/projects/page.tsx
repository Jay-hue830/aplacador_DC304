export const metadata = { title: "Projects | Jaycel Aplacador" };

const projects = [
	{
		id: 1,
		name: "Portfolio Website",
		description:
			"A responsive website that showcases my background and development work.",
	},
	{
		id: 2,
		name: "Task Manager",
		description:
			"A simple application for creating tasks and tracking daily progress.",
	},
	{
		id: 3,
		name: "Weather Dashboard",
		description:
			"A dashboard that displays current weather and forecasts for selected cities.",
	},
];

export default function ProjectsPage() {
	return (
		<main className="flex min-h-screen flex-col items-center p-10">
			<h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
				Projects
			</h1>

			<section className="mt-8 grid w-full max-w-4xl gap-6 md:grid-cols-3">
				{projects.map((project) => (
					<article
						key={project.id}
						className="rounded-lg border border-gray-200 p-6 shadow-sm dark:border-gray-700"
					>
						<h2 className="text-2xl font-semibold">{project.name}</h2>
						<p className="mt-3 text-gray-600 dark:text-gray-400">
							{project.description}
						</p>
					</article>
				))}
			</section>
		</main>
	);
}
