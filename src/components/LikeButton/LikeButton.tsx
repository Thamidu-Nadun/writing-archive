"use client";
import { Heart } from "lucide-react";
import { useState } from "react";

export default function LikeButton() {
  const [isLiked, setIsLiked] = useState(false);
  return (
    <button
      type="button"
      aria-label={isLiked ? "Unlike this piece" : "Like this piece"}
      aria-pressed={isLiked}
      onClick={() => setIsLiked((liked) => !liked)}
      className="inline-flex items-center gap-2 rounded-full px-2 py-1 hover:cursor-pointer text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Heart
        aria-hidden="true"
        className={`size-4 transition-all ${
          isLiked ? "fill-foreground text-foreground" : "fill-transparent"
        }`}
      />
      <span className="tabular-nums">{isLiked ? 11 : 10}</span>
    </button>
  );
}
