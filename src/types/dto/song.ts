import { ContentDto } from "./core";

export type SongDto = ContentDto & {
  albumCover: string;
  audioUrl: string;
};
