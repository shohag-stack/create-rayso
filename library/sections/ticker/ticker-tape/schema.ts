import { ArrowRightIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { anchorField } from "../fields/anchor";
import { doodleField } from "../fields/playful";

export const tickerTape = defineType({
  name: "tickerTape",
  title: "Ticker, crossed tapes",
  type: "object",
  icon: ArrowRightIcon,
  fields: [
    defineField({
      name: "items",
      title: "Words",
      type: "array",
      description: "Short words or phrases on the front tape, e.g. Skills, Mentors, Confidence.",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.required().min(2),
    }),
    defineField({
      name: "secondItems",
      title: "Words on the back tape",
      type: "array",
      description: "Optional. Words on the second, darker tape. Leave empty to repeat the front words.",
      of: [defineArrayMember({ type: "string" })],
      hidden: ({ parent }) => parent?.layout === "single",
    }),
    { ...doodleField("mark", "Mark between words", "star"), description: "The little drawing between words." },
    defineField({
      name: "layout",
      type: "string",
      description: "Crossed: two tapes in an X. Single: one tilted tape.",
      options: { list: ["crossed", "single"], layout: "radio", direction: "horizontal" },
      initialValue: "crossed",
    }),
    defineField({
      name: "speed",
      type: "string",
      options: { list: ["slow", "normal", "fast"], layout: "radio", direction: "horizontal" },
      initialValue: "normal",
    }),
    anchorField,
  ],
  preview: {
    select: { items: "items" },
    prepare: ({ items }) => ({ title: (items ?? []).slice(0, 4).join(" · ") || "Ticker", subtitle: "Ticker, crossed tapes" }),
  },
});
