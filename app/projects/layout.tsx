<<<<<<< HEAD
import type { ReactNode } from "react";

export default function ProjectsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <header className="mx-auto w-full max-w-6xl px-6 pt-8">
        <p className="font-semibold uppercase tracking-widest text-blue-400">
          Jaycel&apos;s Project Space
        </p>
      </header>
      {children}
    </>
=======
export default function ProjectsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <section>
      <div className="border-b px-6 py-3 text-sm font-semibold">
        Jaycel&apos;s Project Collection
      </div>
      {children}
    </section>
>>>>>>> origin/main
  );
}
