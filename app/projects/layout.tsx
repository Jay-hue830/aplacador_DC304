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
  );
}
