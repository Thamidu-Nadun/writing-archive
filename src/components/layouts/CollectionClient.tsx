"use client";
import { ItemCardProps } from "@/src/types/collection";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export default function CollectionClient({
  type,
  fetchItemsFunction,
}: {
  type: string;
  fetchItemsFunction: () => Promise<ItemCardProps[]>;
}) {
  const [items, setItems] = useState<ItemCardProps[]>([]);

  useEffect(() => {
    async function fetchItems() {
      const fetchedItems = await fetchItemsFunction();
      setItems(fetchedItems);
    }
    fetchItems();
  }, []);
  return (
    <section aria-labelledby="poem-collection">
      <div className="mb-3 flex items-center justify-between border-b border-border pb-3 font-lora text-xs text-muted">
        <h2 id="poem-collection" className="tracking-[0.16em] uppercase">
          Collection
        </h2>
        <p>
          {items.length.toString().padStart(2, "0")}{" "}
          {items.length === 1 ? "work" : "works"}
        </p>
      </div>

      <div>
        {items.map((item) => (
          <div
            key={item.id}
            className="hover:translate-x-3 transition-transform duration-300"
          >
            <ItemCard item={item} type={type} />
          </div>
        ))}
      </div>
    </section>
  );
}

const ItemCard = ({ item, type }: { item: ItemCardProps; type: string }) => {
  return (
    <Link
      href={`/${type}/${item.slug}`}
      className="group flex items-start justify-between border-b border-border py-6 transition-colors duration-300 md:px-4 md:py-8 md:hover:bg-white/60"
    >
      <div className="flex flex-col gap-2">
        <time
          dateTime={item.createdAt}
          className="font-lora text-[0.7rem] text-muted"
        >
          {formatDate(item.createdAt)}
        </time>

        <h3 className="font-cormorant text-[2.3rem] leading-[0.95] md:text-5xl">
          {item.title}
        </h3>

        <p className="max-w-[58ch] font-lora text-sm leading-6 text-muted">
          {item.description}
        </p>
      </div>

      <span className="ml-4 hidden md:flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
};
