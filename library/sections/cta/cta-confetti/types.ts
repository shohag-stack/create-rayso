import type { Cta, Tint } from "@/types/sanity";

export interface CtaConfettiData {
  _type: "ctaConfetti";
  _key: string;
  anchor?: string;
  eyebrow?: string;
  heading: string;
  body?: string;
  ctas?: Cta[];
  highFive?: { label?: string; replies?: string[]; startCount?: number; countLabel?: string };
  tint?: Tint;
}
