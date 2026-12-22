import { defineField } from "sanity";

// Shapes for stickers, stat bubbles and photos. Keep in step with frontend/components/ui/playful/shapes.ts.
export const shapeOptions = [
  { title: "Circle", value: "circle" },
  { title: "Arch", value: "arch" },
  { title: "Rounded square", value: "squircle" },
  { title: "Blob", value: "blob" },
  { title: "Flower", value: "flower" },
  { title: "Starburst", value: "burst" },
];

export const shapeField = (initialValue = "circle") =>
  defineField({ name: "shape", type: "string", options: { list: shapeOptions }, initialValue });

// Little drawn marks. Keep in step with frontend/components/icons/Doodles.tsx.
export const doodleOptions = [
  { title: "Star", value: "star" },
  { title: "Heart", value: "heart" },
  { title: "Smiley", value: "smile" },
  { title: "Sparkle", value: "sparkle" },
  { title: "Flower", value: "flower" },
];

export const doodleField = (name = "doodle", title = "Mark", initialValue = "star") =>
  defineField({ name, title, type: "string", options: { list: doodleOptions, layout: "radio", direction: "horizontal" }, initialValue });
