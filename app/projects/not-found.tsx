import Link from "next/link";

<<<<<<< HEAD
export default function ProjectNotFound() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-6 py-16">
      <h1 className="mb-4 text-4xl font-bold">Project not found</h1>
      <p className="mb-8 text-lg text-gray-400">
        We couldn&apos;t find that project. It may not exist or may have moved.
      </p>
      <Link href="/" className="font-semibold text-blue-400 hover:text-blue-300">
        Return home
=======
export default function ProjectsNotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center p-10 text-center">
      <h1 className="text-4xl font-bold">Project Not Found</h1>
      <p className="mt-4">That project could not be found in my project collection.</p>
      <Link className="mt-6 underline" href="/">
        Back to Home
>>>>>>> origin/main
      </Link>
    </main>
  );
}
