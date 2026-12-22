import { SparklesIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { anchorField } from "../fields/anchor";
import { tintField } from "../fields/section";

export const ctaConfetti = defineType({
  name: "ctaConfetti",
  title: "Call to action, confetti",
  type: "object",
  icon: SparklesIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "fun", title: "High five" },
    { name: "options", title: "Options" },
  ],
  fields: [
    defineField({ name: "eyebrow", type: "string", group: "content", description: "Optional small line above the heading." }),
    defineField({ name: "heading", type: "text", rows: 2, group: "content", description: "Big heading in the panel. Each word wobbles under the pointer.", validation: (rule) => rule.required() }),
    defineField({ name: "body", type: "text", rows: 2, group: "content" }),
    defineField({
      name: "ctas",
      title: "Buttons",
      type: "array",
      group: "content",
      description: "Up to two buttons.",
      of: [defineArrayMember({ type: "cta" })],
      validation: (rule) => rule.max(2),
    }),
    defineField({
      name: "highFive",
      title: "High-five button",
      type: "object",
      group: "fun",
      description: "Optional button that bursts confetti and answers with one of your lines. Just for fun: it doesn't send anything.",
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({ name: "label", type: "string", initialValue: "Send a high five", description: "Button text." }),
        defineField({ name: "replies", type: "array", description: "Short replies shown one after another, e.g. \"Ouch, strong one!\"", of: [defineArrayMember({ type: "string" })] }),
        defineField({ name: "startCount", type: "number", description: "Optional number the counter starts from." }),
        defineField({ name: "countLabel", type: "string", description: 'Text after the counter, e.g. "high fives and counting".' }),
      ],
    }),
    { ...tintField("tint", "Panel colour"), group: "options", initialValue: "accent" },
    anchorField,
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title, subtitle: "Call to action, confetti" }),
  },
});
