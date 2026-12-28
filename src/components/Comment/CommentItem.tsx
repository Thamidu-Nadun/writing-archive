export default function CommentItem({
  name,
  comment,
  date,
}: {
  name: string;
  comment: string;
  date?: string;
}) {
  return (
    <article className="border border-border bg-white/55 p-4 sm:p-5">
      <div className="mb-2 flex flex-col gap-1 font-lora text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <p className="font-semibold text-foreground/80">{name || "Anonymous"}</p>
        <p>{date}</p>
      </div>
      <p className="mt-1 font-cormorant text-xl italic leading-7 text-foreground/85 sm:text-2xl">
        {comment}
      </p>
    </article>
  );
}
