import { imageFields, linkFields, sectionHeadingFields } from "@/(core)/fetch/fragments";

export const featuresTiltCardsFields = /* groq */ `
  ${sectionHeadingFields},
  cards[]{ _key, tag, icon, title, body, image{ ${imageFields} }, linkLabel, link{ ${linkFields} }, tint },
  align,
  tone
`;
