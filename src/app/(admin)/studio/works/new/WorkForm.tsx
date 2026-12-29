"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type WorkType = "poem" | "music" | "writing";

const workTypes: { value: WorkType; label: string; endpoint: string }[] = [
  { value: "poem", label: "Poem", endpoint: "/api/poems" },
  { value: "music", label: "Music", endpoint: "/api/songs" },
  { value: "writing", label: "Writing", endpoint: "/api/writing" },
];

const fieldClassName =
  "mt-2 w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-zinc-700 focus:ring-2 focus:ring-zinc-200";

export default function WorkForm({ initialType }: { initialType: WorkType }) {
  const router = useRouter();
  const [type, setType] = useState(initialType);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState("");
  const [visibility, setVisibility] = useState("public");
  const [isFeatured, setIsFeatured] = useState(false);
  const [albumCover, setAlbumCover] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  function updateType(nextType: WorkType) {
    setType(nextType);
    window.history.replaceState(null, "", `/studio/works/new?type=${nextType}`);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    const selectedType = workTypes.find((item) => item.value === type)!;
    const payload = {
      title: title.trim(),
      slug: slug.trim(),
      description: description.trim() || undefined,
      content,
      notes: notes.trim() || undefined,
      visibility,
      isFeatured,
      createdAt: new Date().toISOString(),
      ...(type === "music"
        ? { albumCover: albumCover.trim(), audioUrl: audioUrl.trim() }
        : {}),
    };

    try {
      const response = await fetch(selectedType.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(
          "The work could not be created. Check the fields and try again.",
        );
      }

      router.push("/studio/works");
      router.refresh();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "The work could not be created. Try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl">
      <div className="mb-7 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-zinc-700">
          Work type
          <select
            value={type}
            onChange={(event) => updateType(event.target.value as WorkType)}
            className={fieldClassName}
          >
            {workTypes.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-zinc-700">
          Visibility
          <select
            value={visibility}
            onChange={(event) => setVisibility(event.target.value)}
            className={fieldClassName}
          >
            <option value="public">Public</option>
            <option value="unlisted">Unlisted</option>
            <option value="private">Private</option>
          </select>
        </label>
        <label className="text-sm font-medium text-zinc-700">
          Title
          <input
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className={fieldClassName}
            autoComplete="off"
          />
        </label>
        <label className="text-sm font-medium text-zinc-700">
          Slug
          <input
            required
            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
            title="Use lowercase letters, numbers, and hyphens."
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            className={fieldClassName}
            autoComplete="off"
          />
        </label>
      </div>

      {type === "music" && (
        <div className="mb-7 grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium text-zinc-700">
            Album cover URL
            <input
              required
              type="url"
              value={albumCover}
              onChange={(event) => setAlbumCover(event.target.value)}
              className={fieldClassName}
            />
          </label>
          <label className="text-sm font-medium text-zinc-700">
            Audio URL
            <input
              required
              type="url"
              value={audioUrl}
              onChange={(event) => setAudioUrl(event.target.value)}
              className={fieldClassName}
            />
          </label>
        </div>
      )}

      <label className="mb-5 block text-sm font-medium text-zinc-700">
        Description
        <textarea
          rows={2}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className={fieldClassName}
        />
      </label>
      <label className="mb-5 block text-sm font-medium text-zinc-700">
        Content
        <textarea
          required
          rows={12}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          className={`${fieldClassName} resize-y leading-7`}
        />
      </label>
      <label className="mb-6 block text-sm font-medium text-zinc-700">
        Private notes
        <textarea
          rows={3}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          className={fieldClassName}
        />
      </label>
      <label className="mb-7 inline-flex items-center gap-2 text-sm text-zinc-700">
        <input
          type="checkbox"
          checked={isFeatured}
          onChange={(event) => setIsFeatured(event.target.checked)}
          className="size-4 accent-zinc-900"
        />
        Feature this work
      </label>

      {error && (
        <p role="alert" className="mb-5 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="flex items-center gap-3 border-t border-zinc-200 pt-5">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-10 items-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-wait disabled:opacity-60"
        >
          {isSubmitting ? "Creating…" : "Create work"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/studio/works")}
          className="h-10 rounded-md px-4 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
