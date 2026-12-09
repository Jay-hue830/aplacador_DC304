"use client";

import { useState } from "react";

export default function FavoriteButton({ projectName }: { projectName: string }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      onClick={() => setIsFavorite((favorite) => !favorite)}
      className="mt-6 rounded-lg border border-blue-500 px-5 py-2 font-semibold text-blue-400 transition hover:bg-blue-500 hover:text-white"
    >
      {isFavorite ? `♥ ${projectName} is a favorite` : `♡ Add ${projectName} to favorites`}
    </button>
  );
}
