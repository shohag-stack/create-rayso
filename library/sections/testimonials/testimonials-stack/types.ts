import type { TestimonialData } from "@/types/documents/testimonial";
import type { SectionHeading, SectionTone } from "@/types/sanity";

export interface TestimonialsStackData extends SectionHeading {
  _type: "testimonialsStack";
  _key: string;
  anchor?: string;
  testimonials?: (TestimonialData | null)[];
  hint?: string;
  tone?: SectionTone;
}
