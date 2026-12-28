export type PoemDto = {
  title: string;
  slug: string;
  content: string;
  notes?: string;
  visibility: "public" | "private" | "unlisted";
  isFeatured: boolean;
  createdAt: number;
};
