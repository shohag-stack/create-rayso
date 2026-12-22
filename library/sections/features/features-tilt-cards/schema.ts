import { ThLargeIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { anchorField } from "../fields/anchor";
import { headingAlignField, iconField, sectionHeadingFields, sectionToneField, tintField } from "../fields/section";

export const featuresTiltCards = defineType({
  name: "featuresTiltCards",
  title: "Features, tilting cards",
  type: "object",
  icon: ThLargeIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "options", title: "Options" },
  ],
  fields: [
    ...sectionHeadingFields("content"),
    defineField({
      name: "cards",
      type: "array",
      group: "content",
      description: "Two to four cards side by side.",
      of: [
        defineArrayMember({
          name: "card",
          type: "object",
          fields: [
            defineField({ name: "tag", type: "string", description: 'Optional pill at the top, e.g. "6 weeks" or "Online".' }),
            { ...iconField, description: "Optional icon in a round sticker." },
            defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "body", type: "text", rows: 3 }),
            defineField({ name: "image", type: "imageWithAlt", description: "Optional picture at the bottom of the card." }),
            defineField({ name: "linkLabel", type: "string", description: 'Text of the link at the bottom, e.g. "Find out more". The whole card opens the link.' }),
            defineField({ name: "link", type: "link" }),
            { ...tintField(), description: "Card colour." },
          ],
          preview: { select: { title: "title", subtitle: "tag", media: "image" } },
        }),
      ],
      validation: (rule) => rule.required().min(2).max(4),
    }),
    { ...headingAlignField, group: "options" },
    { ...sectionToneField, group: "options" },
    anchorField,
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title || "Features", subtitle: "Features, tilting cards" }),
  },
});
