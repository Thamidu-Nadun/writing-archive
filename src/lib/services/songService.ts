import * as songRepo from "@/src/lib/repo/songRepo";
import { SongDto } from "@/src/types/dto/song";

export async function getSongs(
  { orderBy }: { orderBy: "asc" | "desc" } = { orderBy: "desc" },
) {
  const songs = songRepo.getSongs({ orderBy });
  return songs ?? [];
}

export function getSongBySlug(slug: string) {
  const songData = songRepo.getSongBySlug(slug);
  return songData ?? null;
}

export function getSongById(id: number) {
  const songData = songRepo.getSongById(id);
  return songData ?? null;
}

export function createSong(data: SongDto) {
  const newSong = songRepo.createSong(data);
  return newSong ?? null;
}

export function updateSong(id: number, data: SongDto) {
  const updatedSong = songRepo.updateSong(id, data);
  return updatedSong ?? null;
}

export function likeSong(id: number, liked: boolean = true) {
  const likedSong = songRepo.likeSong(id, liked);
  return likedSong ?? null;
}

export function deleteSong(id: number) {
  const deletedSong = songRepo.deleteSong(id);
  return deletedSong ?? null;
}
