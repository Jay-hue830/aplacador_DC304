"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={isFavorited}
      onClick={() => setIsFavorited((current) => !current)}
      className="inline-flex shrink-0 whitespace-nowrap rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-500"
    >
      {isFavorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}
