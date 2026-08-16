"use client";

import { KeyboardEvent, ReactNode, useState } from "react";

/**
 * Accessible flip card: front face shows the display name, back face the
 * detail. Flips on hover (desktop), tap (touch) and Enter/Space (keyboard).
 * Reduced-motion users get an instant swap via the global motion override.
 */
export default function FlipCard({
  front,
  back,
}: {
  front: ReactNode;
  back: ReactNode;
}) {
  const [flipped, setFlipped] = useState(false);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setFlipped((v) => !v);
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      onClick={() => setFlipped((v) => !v)}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onBlur={() => setFlipped(false)}
      className="h-full cursor-pointer rounded-card [perspective:1200px]"
    >
      <div
        className={`grid h-full transition-transform duration-500 [transform-style:preserve-3d] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <div className="card flex flex-col p-6 [backface-visibility:hidden] [grid-area:1/1]">
          {front}
        </div>
        <div className="flex flex-col rounded-card bg-indigo p-6 shadow-card [backface-visibility:hidden] [grid-area:1/1] [transform:rotateY(180deg)]">
          {back}
        </div>
      </div>
    </div>
  );
}
