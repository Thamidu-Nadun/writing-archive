import { ContentDto } from "./dto/core";

export type ContentItemProps = ContentDto & {};

export type ContentLayoutProps = {
  type: "poems" | "musics" | "writing";
  title: string;
  children?: React.ReactNode;
  breadcrumbs: {
    previousPages: { name: string; href: string };
  };
  data?: ContentItemProps | null;
};
