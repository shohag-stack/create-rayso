import { imageFields, sectionHeadingFields } from "@/(core)/fetch/fragments";

export const statsBubblesFields = /* groq */ `
  ${sectionHeadingFields},
  stats[]{ _key, value, prefix, suffix, label, shape, tint },
  quote{ text, name, role, photo{ ${imageFields} } },
  tone
`;
