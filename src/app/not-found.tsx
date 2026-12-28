export default function NotFound() {
  return (
    <main className="flex h-[90vh] w-full flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-[clamp(4.5rem,11vw,8.5rem)] leading-[0.82] font-cormorant tracking-tight">
        404
        <span className="text-muted">.</span>
      </h1>
      <p className="max-w-[38ch] text-sm leading-7 text-muted md:pb-1 md:text-right">
        The page you are looking for does not exist.
      </p>
    </main>
  );
}
