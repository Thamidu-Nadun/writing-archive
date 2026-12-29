import * as writingRepo from "@/src/lib/repo/writingRepo";
import { WritingDto } from "@/src/types/dto/writing";

export function createWriting(data: WritingDto) {
  return writingRepo.createWriting(data);
}