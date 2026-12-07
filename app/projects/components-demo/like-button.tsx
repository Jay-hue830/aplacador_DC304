"use client";

import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setLikes(likes + 1)}
      className="px-4 py-2 bg-bluee-500 text-white rounded"
    >
      Likes: {likes}
    </button>
  );
}
