import { defineRelations } from "drizzle-orm";
import { comment, content, poem, song, writing, users } from "./schema";

export const relations = defineRelations(
  {
    content,
    poem,
    song,
    writing,
    users,
    comment,
  },
  (r) => ({
    content: {
      poem: r.one.poem({
        from: r.content.id,
        to: r.poem.contentId,
      }),

      song: r.one.song({
        from: r.content.id,
        to: r.song.contentId,
      }),

      writing: r.one.writing({
        from: r.content.id,
        to: r.writing.contentId,
      }),

      comment: r.many.comment({
        from: r.content.id,
        to: r.comment.contentId,
      }),
    },

    // Poem relations
    poem: {
      content: r.one.content({
        from: r.poem.contentId,
        to: r.content.id,
      }),
    },

    // Song relations
    song: {
      content: r.one.content({
        from: r.song.contentId,
        to: r.content.id,
      }),
    },

    // Writing relations
    writing: {
      content: r.one.content({
        from: r.writing.contentId,
        to: r.content.id,
      }),
    },

    // Comment relations
    comment: {
      content: r.one.content({
        from: r.comment.contentId,
        to: r.content.id,
      }),
    },
  }),
);
