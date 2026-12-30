type ItemCardProps = {
  id: number;
  title: string;
  slug: string;
  description: string;
  createdAt: string;
};

type CollectionLayoutProps = {
  type: "poems" | "music" | "writing" | "archive";
  title: string;
  breadcrumbs: {
    previousPages?: { name: string; href: string }[];
    currentPage: { name: string; href: string };
  };
  items: ItemCardProps[];
};

export type { ItemCardProps, CollectionLayoutProps };
