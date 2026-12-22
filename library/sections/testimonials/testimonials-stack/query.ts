import { pickedTestimonials } from "@/(core)/fetch/documents/testimonial";
import { sectionHeadingFields } from "@/(core)/fetch/fragments";

export const testimonialsStackFields = /* groq */ `
  ${sectionHeadingFields},
  ${pickedTestimonials("testimonials", 8)},
  hint,
  tone
`;
