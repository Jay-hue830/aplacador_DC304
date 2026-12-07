import LikeButton from "./like-button";

export default function ComponentsDemoPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Server vs Client Components</h1>
      <div className="mt-4">
        <LikeButton />
      </div>
    </main>
  );
}