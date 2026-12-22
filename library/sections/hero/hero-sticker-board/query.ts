import { ctaFields, imageFields } from "@/(core)/fetch/fragments";

export const heroStickerBoardFields = /* groq */ `
  badge,
  heading,
  rotatingWords,
  body,
  ctas[]{ ${ctaFields} },
  stickers[]{ _key, kind, image{ ${imageFields} }, label, shape, tint },
  hint,
  size
`;
