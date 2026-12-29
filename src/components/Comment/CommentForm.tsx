"use client";
import { commentContent } from "@/src/lib/actions/content.action";
import { useRouter } from "next/navigation";
import { useState } from "react";

type CommentFormData = {
  name: string;
  comment: string;
};

export default function CommentForm({ contentId }: { contentId: number }) {
  const router = useRouter();
  const [commentData, setCommentData] = useState<CommentFormData>({
    name: "",
    comment: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<
    { type: "success" | "error" | "idle"; message: string }
  >({ type: "idle", message: "" });

  const handleSubmit = async () => {
    const comment = commentData.comment.trim();

    if (!comment) {
      setStatus({
        type: "error",
        message: "Please enter a comment before submitting.",
      });
      return;
    }

    setStatus({ type: "idle", message: "" });
    setIsSubmitting(true);

    try {
      const username = commentData.name.trim() || "Anonymous";
      const newComment = await commentContent(
        contentId ?? 0,
        username,
        comment,
      );

      if (!newComment) {
        throw new Error("Comment submission returned no result.");
      }

      setCommentData({ name: "", comment: "" });
      setStatus({ type: "success", message: "Comment posted successfully!" });
      router.refresh();
    } catch (error) {
      console.error("Error submitting comment:", error);
      setStatus({ type: "error", message: "Error submitting your comment." });
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="flex flex-col gap-5 border border-border bg-white/65 p-4 sm:p-6 md:p-8">
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="font-lora text-sm text-foreground/80">
          Name <span className="text-muted">(optional)</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={commentData.name}
          placeholder="Your name"
          onChange={(e) => {
            setCommentData({ ...commentData, name: e.target.value });
            if (status.type !== "idle") {
              setStatus({ type: "idle", message: "" });
            }
          }}
          className="min-h-11 rounded-sm border border-border bg-background px-3 py-2 font-lora text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="comment"
          className="font-lora text-sm text-foreground/80"
        >
          Your response
        </label>
        <textarea
          id="comment"
          name="comment"
          placeholder="Leave a thoughtful note..."
          value={commentData.comment}
          rows={5}
          onChange={(e) => {
            setCommentData({ ...commentData, comment: e.target.value });
            if (status.type !== "idle") {
              setStatus({ type: "idle", message: "" });
            }
          }}
          className="min-h-32 resize-y rounded-sm border border-border bg-background px-3 py-2 font-lora text-sm leading-6 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
        ></textarea>
        <p className="font-lora text-xs leading-5 text-muted">
          No account needed. Your name is optional. Comments may be reviewed
          before appearing.
        </p>
      </div>
      <div className="flex justify-start sm:justify-end">
        <button
          type="button"
          onClick={handleSubmit}
          className="min-h-11 w-full rounded-sm bg-accent px-5 py-3 font-lora text-sm text-white transition-colors hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 sm:w-auto"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Posting Comment..." : "Post Comment"}
        </button>
      </div>
      {status.message && (
        <p
          role={status.type === "error" ? "alert" : "status"}
          aria-live="polite"
          className={`font-lora text-sm ${
            status.type === "success" ? "text-green-700" : "text-red-700"
          }`}
        >
          {status.message}
        </p>
      )}
    </div>
  );
}
