import { ContentDto } from "./dto/core";

export type ContentItemProps = ContentDto & {};

export type ContentLayoutProps = {
  type: "poems" | "songs" | "stories";
  title: string;
  breadcrumbs: {
    previousPages: { name: string; href: string };
  };
  data?: ContentItemProps | null;
};
