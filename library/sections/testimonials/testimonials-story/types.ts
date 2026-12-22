import type { TestimonialData } from "@/types/documents/testimonial";
import type { Cta, SectionTone } from "@/types/sanity";

export interface TestimonialsStoryData {
  _type: "testimonialsStory";
  _key: string;
  anchor?: string;
  eyebrow?: string;
  heading?: string;
  story?: TestimonialData | null;
  body?: string;
  badgeText?: string;
  cta?: Cta;
  imageSide?: "left" | "right";
  tone?: SectionTone;
}
