import CommentItem from "./CommentItem";

type Comment = {
  name: string;
  comment: string;
  date?: string;
};
const comments: Comment[] = [
  {
    name: "Alice",
    comment: "Beautiful poem! I felt every word.",
    date: "Dec 15, 2026",
  },
  {
    name: "Bob",
    comment: "The imagery is so vivid, I could picture it in my mind.",
    date: "Dec 16, 2026",
  },
  {
    name: "",
    comment: "This poem touched my heart. Thank you for sharing.",
    date: "Dec 17, 2026",
  },
  {
    name: "Diana",
    comment: "I love the rhythm and flow of this piece. Truly captivating.",
    date: "Dec 18, 2026",
  },
  {
    name: "Ethan",
    comment: "The emotions conveyed here are so raw and real. Amazing work.",
    date: "Dec 19, 2026",
  },
];

export default function CommentBox() {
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
      <div className="flex flex-col gap-5 border border-border bg-white/65 p-4 sm:p-6 md:p-8">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="name"
            className="font-lora text-sm text-foreground/80"
          >
            Name <span className="text-muted">(optional)</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your name"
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
            rows={5}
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
            className="min-h-11 w-full rounded-sm bg-accent px-5 py-3 font-lora text-sm text-white transition-colors hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 sm:w-auto"
          >
            Post Comment
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-3" aria-label="Recent responses">
        {comments.map((comment, index) => (
          <CommentItem
            key={index}
            name={comment.name}
            comment={comment.comment}
            date={comment.date}
          />
        ))}
      </div>
    </div>
  );
}
