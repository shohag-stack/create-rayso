import { StackIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { anchorField } from "../fields/anchor";
import { sectionHeadingFields, sectionToneField } from "../fields/section";

export const testimonialsStack = defineType({
  name: "testimonialsStack",
  title: "Testimonials, card stack",
  type: "object",
  icon: StackIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "options", title: "Options" },
  ],
  fields: [
    ...sectionHeadingFields("content"),
    defineField({
      name: "testimonials",
      type: "array",
      group: "content",
      description: "Testimonials in the stack, top card first (up to 8). Empty shows the newest ones.",
      of: [defineArrayMember({ type: "reference", to: [{ type: "testimonial" }] })],
      validation: (rule) => rule.max(8),
    }),
    defineField({ name: "hint", type: "string", group: "content", description: 'Optional small note by the arrows, e.g. "Swipe the card away".' }),
    { ...sectionToneField, group: "options" },
    anchorField,
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title || "Testimonials", subtitle: "Testimonials, card stack" }),
  },
});
