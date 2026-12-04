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
  );
}
