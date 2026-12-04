"use client";

export default function ProjectsError({
  error,
  retry,
}: {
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
      >
        Try again
      </button>
    </main>
  );
}
