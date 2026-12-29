"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  Check,
  Copy,
  Download,
  MoreHorizontal,
  Pause,
  Play,
} from "lucide-react";

type MusicBannerProps = {
  title: string;
  albumCover: string;
  audioUrl: string;
};

function formatDuration(duration: number) {
  if (!Number.isFinite(duration)) return "--:--";

  const minutes = Math.floor(duration / 60);
  const seconds = Math.floor(duration % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export default function MusicBanner({
  title,
  albumCover,
  audioUrl,
}: MusicBannerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);
  const [playbackError, setPlaybackError] = useState("");
  const [duration, setDuration] = useState("--:--");

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audioUrl.trim()) {
      setPlaybackError("We can't play this audio.");
      return;
    }

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      setPlaybackError("");
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Audio playback failed:", error);
        setPlaybackError("We can't play this audio.");
      }
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setHasCopied(true);
      window.setTimeout(() => setHasCopied(false), 1800);
    } catch (error) {
      console.error("Could not copy the song link:", error);
    }
  };

  return (
    <div className="group relative flex w-full max-w-sm items-center gap-3 rounded-md border bg-card p-2 pr-3 text-card-foreground">
      {/* Thumbnail and Play Button */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause" : "Play"}
        className="group/play relative size-12 shrink-0 overflow-hidden rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image
          src={albumCover}
          alt={`${title} album cover`}
          fill
          sizes="48px"
          unoptimized
          className="object-cover grayscale contrast-[1.08] brightness-90"
        />

        <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 transition-opacity group-hover/play:opacity-100 group-focus-visible/play:opacity-100">
          {isPlaying ? (
            <Pause className="size-4 fill-current" />
          ) : (
            <Play className="size-4 fill-current" />
          )}
        </span>
      </button>

      {/* Song Information */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{title}</p>
        {playbackError ? (
          <p role="alert" className="truncate text-xs text-destructive">
            {playbackError}
          </p>
        ) : (
          <p className="truncate text-xs text-muted-foreground">Audio</p>
        )}
      </div>

      {/* Duration */}
      <span className="text-xs tabular-nums text-muted-foreground">
        {duration}
      </span>

      {/* More Options */}
      <div className="relative">
        <button
          type="button"
          aria-label="More song options"
          aria-haspopup="menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-muted/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <MoreHorizontal className="size-4" />
        </button>

        {isMenuOpen && (
          <div
            role="menu"
            className="absolute right-0 top-full z-20 mt-2 w-44 overflow-hidden rounded-lg border border-border bg-card py-1 shadow-[0_12px_30px_rgba(24,24,27,0.12)]"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                togglePlay();
                setIsMenuOpen(false);
              }}
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-foreground transition-colors hover:bg-muted/10"
            >
              {isPlaying ? (
                <Pause className="size-4" />
              ) : (
                <Play className="size-4" />
              )}
              {isPlaying ? "Pause track" : "Play track"}
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                copyLink();
                setIsMenuOpen(false);
              }}
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-foreground transition-colors hover:bg-muted/10"
            >
              {hasCopied ? (
                <Check className="size-4" />
              ) : (
                <Copy className="size-4" />
              )}
              {hasCopied ? "Link copied" : "Copy song link"}
            </button>

            {audioUrl && (
              <a
                role="menuitem"
                href={audioUrl}
                download
                onClick={() => setIsMenuOpen(false)}
                className="flex w-full items-center gap-2 px-3 py-2 text-xs text-foreground transition-colors hover:bg-muted/10"
              >
                <Download className="size-4" />
                Download audio
              </a>
            )}
          </div>
        )}
      </div>

      {/* Audio */}
      <audio
        ref={audioRef}
        src={audioUrl || undefined}
        preload="metadata"
        onLoadedMetadata={(event) =>
          setDuration(formatDuration(event.currentTarget.duration))
        }
        onError={() => {
          setIsPlaying(false);
          setPlaybackError("We can't play this audio.");
        }}
        onEnded={() => setIsPlaying(false)}
      />
    </div>
  );
}
