"use client";

import { gsap } from "./gsap";

// Theme colours for the pieces, so confetti matches every theme
const COLORS = ["var(--color-accent)", "var(--color-surface-alt)", "var(--color-surface-inverse)", "var(--color-fg-inverse)", "var(--color-accent-hover)"];
const SHAPES = ["50%", "2px", "50% 50% 0 50%"];

// A burst of confetti from the middle of `from`. Pieces are removed when they land.
export function burstConfetti(from: HTMLElement, count = 42) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = from.getBoundingClientRect();
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:80;overflow:hidden";
  document.body.appendChild(layer);

  const pieces = Array.from({ length: count }, (_, i) => {
    const piece = document.createElement("span");
    const size = gsap.utils.random(7, 14);
    piece.style.cssText = `position:absolute;left:${box.left + box.width / 2}px;top:${box.top + box.height / 2}px;width:${size}px;height:${size * gsap.utils.random(0.4, 1.4)}px;background:${COLORS[i % COLORS.length]};border-radius:${SHAPES[i % SHAPES.length]}`;
    layer.appendChild(piece);
    return piece;
  });

  const tl = gsap.timeline({ onComplete: () => layer.remove() });
  pieces.forEach((piece) => {
    const angle = gsap.utils.random(-Math.PI * 0.95, -Math.PI * 0.05);
    const power = gsap.utils.random(120, 340);
    tl.to(piece, { x: Math.cos(angle) * power, y: Math.sin(angle) * power, rotation: gsap.utils.random(-360, 360), duration: gsap.utils.random(0.45, 0.7), ease: "power3.out" }, 0)
      .to(piece, { y: `+=${gsap.utils.random(260, 480)}`, x: `+=${gsap.utils.random(-60, 60)}`, rotation: `+=${gsap.utils.random(-540, 540)}`, opacity: 0, duration: gsap.utils.random(1, 1.6), ease: "power1.in" }, ">-0.05");
  });
}
