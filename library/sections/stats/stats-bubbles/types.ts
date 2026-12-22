import type { Shape } from "@/components/ui/playful/shapes";
import type { SanityImage, SectionHeading, SectionTone, Tint } from "@/types/sanity";

export interface StatBubble {
  _key?: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label?: string;
  shape?: Shape;
  tint?: Tint;
}

export interface StatsBubblesData extends SectionHeading {
  _type: "statsBubbles";
  _key: string;
  anchor?: string;
  stats?: StatBubble[];
  quote?: { text?: string; name?: string; role?: string; photo?: SanityImage };
  tone?: SectionTone;
}
