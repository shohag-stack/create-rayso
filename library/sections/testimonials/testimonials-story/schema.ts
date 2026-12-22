import { UserIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";
import { anchorField } from "../fields/anchor";
import { sectionToneField } from "../fields/section";

export const testimonialsStory = defineType({
  name: "testimonialsStory",
  title: "Testimonials, featured story",
  type: "object",
  icon: UserIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "options", title: "Options" },
  ],
  fields: [
    defineField({ name: "eyebrow", type: "string", group: "content", description: 'Optional small line above the heading, e.g. "Her story".' }),
    defineField({ name: "heading", type: "text", rows: 2, group: "content", description: "Optional heading above the quote." }),
    defineField({
      name: "story",
      type: "reference",
      group: "content",
      to: [{ type: "testimonial" }],
      description: "The testimonial to feature: its photo, quote, name and numbers are shown. Empty shows the newest one.",
    }),
    defineField({ name: "body", type: "text", rows: 3, group: "content", description: "Optional extra text under the quote, e.g. what happened next." }),
    defineField({ name: "badgeText", title: "Round badge text", type: "string", group: "content", description: 'Optional words that spin around the badge on the photo, e.g. "Real people · real jobs ·". Keep it under 30 characters.' }),
    defineField({ name: "cta", title: "Button", type: "cta", group: "content" }),
    defineField({
      name: "imageSide",
      title: "Photo side",
      type: "string",
      group: "options",
      options: { list: ["left", "right"], layout: "radio", direction: "horizontal" },
      initialValue: "left",
    }),
    { ...sectionToneField, group: "options" },
    anchorField,
  ],
  preview: {
    select: { title: "heading", name: "story.name", media: "story.photo" },
    prepare: ({ title, name, media }) => ({ title: title || name || "Featured story", subtitle: "Testimonials, featured story", media }),
  },
});
