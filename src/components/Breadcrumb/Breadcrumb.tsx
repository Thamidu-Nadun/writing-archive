import { Slash } from "lucide-react";
import Link from "next/link";

export default function BreadCrumb({
  previousPages,
  currentPage,
}: {
  previousPages: { name: string; href: string }[];
  currentPage: { name: string; href: string };
}) {
  return (
    <div className="flex flex-wrap justify-center items-center space-x-2 text-sm text-gray-500 font-medium font-lora">
      <Link href="/" className="text-gray-400">
        Home
      </Link>
      <Slash className="w-4 h-4 text-gray-400" />
      {previousPages &&
        previousPages.map((page, idx) => (
          <div key={idx} className="flex items-center space-x-2">
            <Link href={page.href}>{page.name}</Link>
            <Slash className="w-4 h-4 text-gray-400" />
          </div>
        ))}
      {currentPage && (
        <div className="flex items-center space-x-2">
          <Link href={currentPage.href} className="text-primary font-lora">
            {currentPage.name}
          </Link>
        </div>
      )}
    </div>
  );
}
