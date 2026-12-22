import type { Shape } from "@/components/ui/playful/shapes";
import type { Cta, SanityImage, Tint } from "@/types/sanity";

export interface HeroSticker {
  _key?: string;
  kind: "photo" | "text" | "eyes";
  image?: SanityImage;
  label?: string;
  shape?: Shape;
  tint?: Tint;
}

export interface HeroStickerBoardData {
  _type: "heroStickerBoard";
  _key: string;
  anchor?: string;
  badge?: string;
  heading: string;
  rotatingWords?: string[];
  body?: string;
  ctas?: Cta[];
  stickers?: HeroSticker[];
  hint?: string;
  size?: "full" | "compact";
}
