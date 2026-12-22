"use client";

import { useEffect, useRef } from "react";

// Two eyes whose pupils follow the pointer around the page. Purely decorative.
export function GooglyEyes({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const pupils = Array.from(root.querySelectorAll<HTMLElement>("[data-pupil]"));
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const pupil of pupils) {
          const eye = pupil.parentElement!.getBoundingClientRect();
          const dx = e.clientX - (eye.left + eye.width / 2);
          const dy = e.clientY - (eye.top + eye.height / 2);
          const angle = Math.atan2(dy, dx);
          const reach = Math.min(Math.hypot(dx, dy) / 12, eye.width * 0.22);
          pupil.style.transform = `translate(${Math.cos(angle) * reach}px, ${Math.sin(angle) * reach}px)`;
        }
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span ref={ref} aria-hidden className={`inline-flex gap-[6%] ${className}`}>
      {[0, 1].map((i) => (
        <span key={i} className="relative grid aspect-square w-[42%] place-items-center rounded-full bg-on-media shadow-[inset_0_-3px_0_rgb(0_0_0/0.12)]">
          <span data-pupil className="block aspect-square w-[46%] rounded-full bg-on-media-fg transition-transform duration-150 ease-out" />
        </span>
      ))}
    </span>
  );
}
