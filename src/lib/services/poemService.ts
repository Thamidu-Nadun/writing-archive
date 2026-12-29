import * as poemRepo from "@/src/lib/repo/poemRepo";
import { PoemDto } from "@/src/types/dto/poem";

export function getPoems(orderBy: "asc" | "desc" = "desc") {
  const poems = poemRepo.getPoems(orderBy);
  return poems ?? [];
}

export function getPoemBySlug(slug: string) {
  const poemData = poemRepo.getPoemBySlug(slug);
  return poemData ?? null;
}

export function getPoemById(id: number) {
  const poemData = poemRepo.getPoemById(id);
  return poemData ?? null;
}

export function createPoem(data: PoemDto) {
  const newPoem = poemRepo.createPoem(data);
  return newPoem ?? null;
}

export function updatePoem(id: number, data: PoemDto) {
  const updatedPoem = poemRepo.updatePoem(id, data);
  return updatedPoem ?? null;
}

export function deletePoem(id: number) {
  const deletedPoem = poemRepo.deletePoem(id);
  return deletedPoem ?? null;
}
