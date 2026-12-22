import { DragHandleIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { anchorField } from "../fields/anchor";
import { shapeField } from "../fields/playful";
import { tintField } from "../fields/section";

export const heroStickerBoard = defineType({
  name: "heroStickerBoard",
  title: "Hero, sticker board",
  type: "object",
  icon: DragHandleIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "stickers", title: "Stickers" },
    { name: "layout", title: "Layout" },
  ],
  fields: [
    defineField({ name: "badge", type: "string", group: "content", description: 'Optional pill above the heading with a blinking dot, e.g. "Spring applications are open".' }),
    defineField({ name: "heading", type: "text", rows: 2, group: "content", description: "The big heading. Press Enter for a line break.", validation: (rule) => rule.required() }),
    defineField({
      name: "rotatingWords",
      title: "Swapping last line",
      type: "array",
      group: "content",
      description: "Words or short phrases shown one after another under the heading, with a drawn underline. The first one is shown when animations are off.",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.max(8),
    }),
    defineField({ name: "body", type: "text", rows: 2, group: "content", description: "Short text under the heading." }),
    defineField({
      name: "ctas",
      title: "Buttons",
      type: "array",
      group: "content",
      description: "Up to two buttons under the text.",
      of: [defineArrayMember({ type: "cta" })],
      validation: (rule) => rule.max(2),
    }),
    defineField({
      name: "stickers",
      type: "array",
      group: "stickers",
      description: "Up to seven stickers around the heading. Visitors can drag and throw them. On phones the first four sit in a row under the buttons.",
      of: [
        defineArrayMember({
          name: "sticker",
          type: "object",
          fields: [
            defineField({
              name: "kind",
              type: "string",
              description: "Photo: a picture cut into a shape. Text: a coloured badge with a few words. Eyes: googly eyes that follow the pointer.",
              options: { list: [{ title: "Photo", value: "photo" }, { title: "Text", value: "text" }, { title: "Googly eyes", value: "eyes" }], layout: "radio", direction: "horizontal" },
              initialValue: "photo",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "image", type: "imageWithAlt", hidden: ({ parent }) => parent?.kind !== "photo" }),
            defineField({ name: "label", type: "string", description: 'A few words, e.g. "Est. 2019" or "hi!".', hidden: ({ parent }) => parent?.kind === "photo" }),
            { ...shapeField("circle"), description: "Shape the photo or badge is cut into." },
            { ...tintField(), description: "Colour of text and eye stickers.", hidden: ({ parent }: { parent?: { kind?: string } }) => parent?.kind === "photo" },
          ],
          preview: {
            select: { kind: "kind", label: "label", media: "image", alt: "image.alt" },
            prepare: ({ kind, label, media, alt }) => ({ title: label || alt || "Sticker", subtitle: kind, media }),
          },
        }),
      ],
      validation: (rule) => rule.max(7),
    }),
    defineField({ name: "hint", type: "string", group: "stickers", description: 'Optional little hand-written note next to the stickers, e.g. "psst, you can throw these".' }),
    defineField({
      name: "size",
      type: "string",
      group: "layout",
      description: "Full fills the screen; compact is shorter, for inner pages.",
      options: { list: ["full", "compact"], layout: "radio", direction: "horizontal" },
      initialValue: "full",
    }),
    anchorField,
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title, subtitle: "Hero, sticker board" }),
  },
});
