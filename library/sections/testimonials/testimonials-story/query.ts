import { testimonialFields } from "@/(core)/fetch/documents/testimonial";
import { ctaFields } from "@/(core)/fetch/fragments";

export const testimonialsStoryFields = /* groq */ `
  eyebrow,
  heading,
  "story": coalesce(story->{ ${testimonialFields} }, *[_type == "testimonial"] | order(_createdAt desc)[0]{ ${testimonialFields} }),
  body,
  badgeText,
  cta{ ${ctaFields} },
  imageSide,
  tone
`;
