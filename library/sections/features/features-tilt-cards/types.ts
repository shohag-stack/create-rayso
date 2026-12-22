import type { SanityImage, SanityLink, SectionHeading, SectionTone, Tint } from "@/types/sanity";

export interface TiltCard {
  _key?: string;
  tag?: string;
  icon?: string;
  title: string;
  body?: string;
  image?: SanityImage;
  linkLabel?: string;
  link?: SanityLink;
  tint?: Tint;
}

export interface FeaturesTiltCardsData extends SectionHeading {
  _type: "featuresTiltCards";
  _key: string;
  anchor?: string;
  cards?: TiltCard[];
  align?: "left" | "center";
  tone?: SectionTone;
}
