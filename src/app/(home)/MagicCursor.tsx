"use client";

import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

type MagicCursorProps = {
  children: ReactNode;
  className: string;
};

function MagicCursor({ children, className }: MagicCursorProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;

    const section = sectionRef.current;
    const cursor = cursorRef.current;
    if (!section || !cursor) return;

    const bounds = section.getBoundingClientRect();
    const isOverText =
      event.target instanceof Element && Boolean(event.target.closest("h2, p"));

    cursor.style.transform = `translate3d(${event.clientX - bounds.left}px, ${event.clientY - bounds.top}px, 0) translate(-50%, -50%)`;
    cursor.dataset.visible = "true";
    cursor.dataset.hover = String(isOverText);
  }

  function handlePointerLeave() {
    if (cursorRef.current) {
      cursorRef.current.dataset.visible = "false";
      cursorRef.current.dataset.hover = "false";
    }
  }

  return (
    <section
      ref={sectionRef}
      className={`relative ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
      <span ref={cursorRef} className="magic-cursor" aria-hidden="true" />
    </section>
  );
}

export default MagicCursor;