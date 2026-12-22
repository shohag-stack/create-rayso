import { ctaFields, linkFields, sectionHeadingFields } from "@/(core)/fetch/fragments";

export const eventsTicketsFields = /* groq */ `
  ${sectionHeadingFields},
  events[]{ _key, title, date, time, location, format, price, buttonLabel, link{ ${linkFields} }, tint },
  showFilters,
  filterLabels{ all, online, inPerson },
  cta{ ${ctaFields} },
  tone
`;
