import type { CSSProperties } from "react";

// Shapes editors pick for stickers, stat bubbles and photos (studio/schemaTypes/fields/playful.ts shapeOptions).
// Simple ones are a border radius; the rest are SVG masks, so they scale with the box.
export type Shape = "circle" | "arch" | "squircle" | "blob" | "flower" | "burst";

const svg = (body: string) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>${body}</svg>`)}")`;

const ring = (count: number, outer: number, inner: number) =>
  Array.from({ length: count * 2 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI * i) / count - Math.PI / 2;
    return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");

const petals = Array.from({ length: 8 }, (_, i) => {
  const a = (Math.PI * 2 * i) / 8;
  return `<circle cx='${(50 + 31 * Math.cos(a)).toFixed(2)}' cy='${(50 + 31 * Math.sin(a)).toFixed(2)}' r='19'/>`;
}).join("");

const masks: Partial<Record<Shape, string>> = {
  blob: svg("<path d='M52 2c20 0 38 10 44 28s-2 40-14 54-34 18-50 10S2 70 3 50 14 14 30 6c7-3 14-4 22-4Z'/>"),
  flower: svg(`<circle cx='50' cy='50' r='34'/>${petals}`),
  burst: svg(`<polygon points='${ring(14, 50, 41)}'/>`),
};

const radii: Partial<Record<Shape, string>> = {
  circle: "rounded-full",
  arch: "rounded-t-full rounded-b-card",
  squircle: "rounded-[32%]",
};

// Class and style that cut a box into the shape
export function shapeProps(shape: Shape = "circle"): { className: string; style: CSSProperties } {
  const mask = masks[shape];
  if (!mask) return { className: radii[shape] ?? "rounded-full", style: {} };
  return {
    className: "",
    style: { maskImage: mask, WebkitMaskImage: mask, maskSize: "100% 100%", WebkitMaskSize: "100% 100%", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat" },
  };
}
