import Link from "next/link";

export default function ProjectsNotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center p-10 text-center">
      <h1 className="text-4xl font-bold">Project Not Found</h1>
      <p className="mt-4">That project could not be found in my project collection.</p>
      <Link className="mt-6 underline" href="/">
        Back to Home
      </Link>
    </main>
  );
}
