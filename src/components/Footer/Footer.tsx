async function getRenderedAt() {
  "use cache";
  return new Date().getFullYear();
}

async function Footer() {
  const renderedAt = await getRenderedAt();

  return (
    <footer className="w-full bg-white px-6 md:px-12 lg:px-24 xl:px-40 py-6 flex flex-col items-center gap-2 border-t border-zinc-200 text-center md:flex-row md:justify-between md:text-left">
      <span className="text-muted text-sm">
        &copy; {renderedAt} Nadun. All rights reserved.
      </span>
      <span className="text-muted text-sm">
        written quietly, shared freely.
      </span>
    </footer>
  );
}

export default Footer;
