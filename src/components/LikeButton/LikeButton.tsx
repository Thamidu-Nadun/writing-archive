"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import { likeContent } from "@/src/lib/actions/content.action";

export default function LikeButton({
  contentId,
  likeCount,
}: {
  contentId?: number;
  likeCount?: number;
}) {
  const [likes, setLikes] = useState(likeCount ?? 0);
  const [isPending, setIsPending] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = async () => {
    if (!contentId) return;

    setIsPending(true);

    try {
      const updatedContent = await likeContent(contentId, !isLiked);

      if (updatedContent) {
        setLikes(updatedContent.likes ?? likes);
        setIsLiked(!isLiked);
      }
    } catch (error) {
      console.error("Error liking content:", error);
    }
  };

  return (
    <button
      type="button"
      aria-label={isLiked ? "Unlike this piece" : "Like this piece"}
      aria-pressed={isLiked}
      disabled={isPending || !contentId}
      onClick={handleLike}
      className="inline-flex items-center gap-2 rounded-full px-2 py-1 hover:cursor-pointer text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Heart
        aria-hidden="true"
        className={`size-4 transition-all ${
          isLiked ? "fill-foreground text-foreground" : "fill-transparent"
        }`}
      />
      <span className="tabular-nums">{likes}</span>
    </button>
  );
}
