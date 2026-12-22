import { BarChartIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { anchorField } from "../fields/anchor";
import { shapeField } from "../fields/playful";
import { sectionHeadingFields, sectionToneField, tintField } from "../fields/section";

export const statsBubbles = defineType({
  name: "statsBubbles",
  title: "Stats, bubbles",
  type: "object",
  icon: BarChartIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "quote", title: "Quote" },
    { name: "options", title: "Options" },
  ],
  fields: [
    ...sectionHeadingFields("content"),
    defineField({
      name: "stats",
      type: "array",
      group: "content",
      description: "Two to four numbers. Each counts up from zero when it scrolls into view.",
      of: [
        defineArrayMember({
          name: "stat",
          type: "object",
          fields: [
            defineField({ name: "value", type: "number", description: "The number, e.g. 500. Decimals are kept (4.9).", validation: (rule) => rule.required() }),
            defineField({ name: "prefix", type: "string", description: 'Optional, before the number, e.g. "$".' }),
            defineField({ name: "suffix", type: "string", description: 'Optional, after the number, e.g. "+" or "%".' }),
            defineField({ name: "label", type: "string", description: 'What the number means, e.g. "women in paid roles".' }),
            { ...shapeField("blob"), description: "Shape of the coloured bubble." },
            { ...tintField(), description: "Colour of the bubble." },
          ],
          preview: {
            select: { value: "value", prefix: "prefix", suffix: "suffix", label: "label" },
            prepare: ({ value, prefix, suffix, label }) => ({ title: `${prefix ?? ""}${value ?? ""}${suffix ?? ""}`, subtitle: label }),
          },
        }),
      ],
      validation: (rule) => rule.required().min(2).max(4),
    }),
    defineField({
      name: "quote",
      type: "object",
      group: "quote",
      description: "Optional short quote in a card next to the numbers.",
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({ name: "text", type: "text", rows: 3 }),
        defineField({ name: "name", type: "string" }),
        defineField({ name: "role", type: "string", description: 'e.g. "Fellow, class of 2024".' }),
        defineField({ name: "photo", type: "imageWithAlt" }),
      ],
    }),
    { ...sectionToneField, group: "options" },
    anchorField,
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title || "Stats", subtitle: "Stats, bubbles" }),
  },
});
