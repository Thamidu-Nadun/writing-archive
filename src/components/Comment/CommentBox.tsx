import CommentItem from "./CommentItem";
import CommentForm from "./CommentForm";
import { getCommentsByContentId } from "@/src/lib/services/commentService";

type Comment = {
  commentId: number;
  contentId: number;
  createdAt: Date;
  message: string;
  username: string;
};

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default async function CommentBox({
  contentId,
}: {
  contentId?: number;
}) {
  const comments = (await getCommentsByContentId(contentId ?? 0)) ?? [];
  return (
    <div className="flex flex-col gap-7 sm:gap-8">
      <div>
        <p className="font-lora text-xs uppercase tracking-[0.16em] text-accent">
          A small response
        </p>
        <h2 className="mt-2 font-cormorant text-[clamp(2.5rem,6vw,4rem)] leading-[0.95]">
          Leave a little something.
        </h2>
      </div>
      <CommentForm contentId={contentId ?? 0} />
      <div className="flex flex-col gap-3" aria-label="Recent responses">
        {comments.map((comment, index) => (
          <CommentItem
            key={index}
            name={comment.username}
            comment={comment.message}
            date={formatDate(new Date(comment.createdAt))}
          />
        ))}
      </div>
    </div>
  );
}
