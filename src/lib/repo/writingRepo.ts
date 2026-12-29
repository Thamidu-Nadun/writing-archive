import { db } from "@/src/db";
import { content, writing } from "@/src/db/schema";
import { WritingDto } from "@/src/types/dto/writing";

export function createWriting(data: WritingDto) {
	try {
		return db.transaction((tx) => {
			const [newContent] = tx
				.insert(content)
				.values({
					title: data.title,
					slug: data.slug,
					content: data.content,
					description: data.description ?? null,
					isFeatured: data.isFeatured,
					createdAt: data.createdAt ? new Date(data.createdAt) : new Date(),
					notes: data.notes ?? null,
					visibility: data.visibility,
				})
				.returning()
				.all();

			const [newWriting] = tx
				.insert(writing)
				.values({ contentId: newContent.id })
				.returning()
				.all();

			return { ...newContent, writing: newWriting };
		});
	} catch (error) {
		console.error("Error creating writing:", error);
		return null;
	}
}
