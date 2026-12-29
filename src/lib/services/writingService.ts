import * as writingRepo from "@/src/lib/repo/writingRepo";
import { WritingDto } from "@/src/types/dto/writing";

export function getWritings(orderBy: "asc" | "desc" = "desc") {
  return writingRepo.getWritings(orderBy);
}

export function getWritingBySlug(slug: string) {
  return writingRepo.getWritingBySlug(slug);
}

export function getWritingById(id: number) {
  return writingRepo.getWritingById(id);
}

export function createWriting(data: WritingDto) {
  return writingRepo.createWriting(data);
}

export function updateWriting(id: number, data: WritingDto) {
  return writingRepo.updateWriting(id, data);
}

export function deleteWriting(id: number) {
  return writingRepo.deleteWriting(id);
}
