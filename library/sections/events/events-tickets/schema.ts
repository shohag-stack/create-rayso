import { CalendarIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { anchorField } from "../fields/anchor";
import { sectionHeadingFields, sectionToneField, tintField } from "../fields/section";

export const eventsTickets = defineType({
  name: "eventsTickets",
  title: "Events, tickets",
  type: "object",
  icon: CalendarIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "options", title: "Options" },
  ],
  fields: [
    ...sectionHeadingFields("content"),
    defineField({
      name: "events",
      type: "array",
      group: "content",
      description: "Events in the order they should appear (usually soonest first).",
      of: [
        defineArrayMember({
          name: "event",
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "date", type: "date", description: "Shown big on the ticket stub.", validation: (rule) => rule.required() }),
            defineField({ name: "time", type: "string", description: 'e.g. "6:30 to 8:30 pm".' }),
            defineField({ name: "location", type: "string", description: 'e.g. "Leeds, The Corn Exchange" or "Zoom".' }),
            defineField({
              name: "format",
              type: "string",
              description: "Used by the filter pills.",
              options: { list: [{ title: "In person", value: "in-person" }, { title: "Online", value: "online" }], layout: "radio", direction: "horizontal" },
              initialValue: "in-person",
            }),
            defineField({ name: "price", type: "string", description: 'e.g. "Free" or "£12".' }),
            defineField({ name: "buttonLabel", type: "string", initialValue: "Register", description: "Text of the button." }),
            defineField({ name: "link", type: "link", description: "Where the button goes, e.g. your booking page." }),
            { ...tintField("tint", "Stub colour"), description: "Colour of the ticket stub with the date." },
          ],
          preview: { select: { title: "title", subtitle: "date" } },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({ name: "showFilters", title: "Show filter pills", type: "boolean", group: "options", initialValue: true, description: "Pills that show all, online only or in-person only events." }),
    defineField({
      name: "filterLabels",
      type: "object",
      group: "options",
      description: "Text on the filter pills.",
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: "all", type: "string", initialValue: "All events" }),
        defineField({ name: "online", type: "string", initialValue: "Online" }),
        defineField({ name: "inPerson", type: "string", initialValue: "In person" }),
      ],
    }),
    defineField({ name: "cta", title: "Button", type: "cta", group: "content", description: 'Optional button under the tickets, e.g. "All events".' }),
    { ...sectionToneField, group: "options" },
    anchorField,
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({ title: title || "Events", subtitle: "Events, tickets" }),
  },
});
