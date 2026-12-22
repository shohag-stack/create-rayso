import { ctaFields } from "@/(core)/fetch/fragments";

export const ctaConfettiFields = /* groq */ `
  eyebrow,
  heading,
  body,
  ctas[]{ ${ctaFields} },
  highFive{ label, replies, startCount, countLabel },
  tint
`;
