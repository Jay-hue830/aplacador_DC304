export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center p-10 text-center">
      <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
        About
      </h1>

      <div className="mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
        <p>
          My name is Jaycel Aplacador, and I am learning to build modern web
          applications with Next.js and React.
        </p>
        <p className="mt-3">
          I enjoy creating useful, accessible projects and improving my skills
          through hands-on development.
        </p>
      </div>
    </main>
  );
}
