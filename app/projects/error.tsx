"use client";

export default function ProjectsError({
  error,
  retry,
}: {
<<<<<<< HEAD
  error: unknown;
  retry: () => void;
}) {
  const message =
    error instanceof Error ? error.message : "An unexpected error occurred.";

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-6 py-16">
      <h1 className="mb-4 text-4xl font-bold">Something went wrong</h1>
      <p className="mb-8 text-lg text-gray-400">{message}</p>
      <button
        type="button"
        onClick={retry}
        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-500"
=======
  error: Error;
  retry: () => void;
}) {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center p-10 text-center">
      <h1 className="text-3xl font-bold text-red-600">Could not open project</h1>
      <p className="mt-4">{error.message}</p>
      <button
        className="mt-6 rounded-md border px-4 py-2"
        type="button"
        onClick={() => retry()}
>>>>>>> origin/main
      >
        Try again
      </button>
    </main>
  );
}
