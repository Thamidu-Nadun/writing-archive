export type ContentDto = {
  id: number;
  title: string;
  slug: string;
  content: string;
  description?: string;
  notes?: string;
  likes: number;
  views: number;
  visibility: "public" | "private" | "unlisted";
  isFeatured: boolean;
  createdAt: string;
};
