"use client";
import { useEffect } from "react";

export default function GlobalClick() {
  useEffect(() => {
    const audio = new Audio("/sounds/mouse-click-soft.mp3");
    audio.preload = "auto";
    audio.volume = 0.2;

    const handleClick = () => {
      audio.currentTime = 0;

      audio.play().catch((error) => {
        console.error("Error playing audio:", error);
      });
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
