export type ContentDto = {
  title: string;
  slug: string;
  content: string;
  description?: string;
  notes?: string;
  visibility: "public" | "private" | "unlisted";
  isFeatured: boolean;
  createdAt: string;
};
