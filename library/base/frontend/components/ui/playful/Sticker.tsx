import Image from "next/image";
import { imagePosition, imageSrc } from "@/(core)/sanity/lib/image";
import { tint as tints } from "@/components/ui/tint";
import type { SanityImage, Tint } from "@/types/sanity";
import { GooglyEyes } from "./GooglyEyes";
import { shapeProps, type Shape } from "./shapes";

export interface StickerData {
  kind: "photo" | "text" | "eyes";
  image?: SanityImage;
  label?: string;
  shape?: Shape;
  tint?: Tint;
}

// A die-cut sticker: a photo, a few words or googly eyes, cut into a shape with a white edge and a soft shadow.
// Size it with the className (a width; the sticker is square).
export function Sticker({ sticker, className = "", sizes = "200px" }: { sticker: StickerData; className?: string; sizes?: string }) {
  const shape = shapeProps(sticker.shape ?? "circle");
  const src = sticker.kind === "photo" ? imageSrc(sticker.image, 600) : undefined;
  const panel = tints[sticker.tint ?? (sticker.kind === "eyes" ? "accent" : "alt")];

  return (
    <span className={`relative block aspect-square drop-shadow-[0_14px_22px_rgb(0_0_0/0.16)] ${className}`}>
      {/* The white die-cut edge */}
      <span aria-hidden className={`absolute inset-0 bg-on-media ${shape.className}`} style={shape.style} />
      <span className={`absolute inset-[5%] grid place-items-center overflow-hidden ${shape.className} ${src ? "" : panel}`} style={shape.style}>
        {src ? (
          <Image
            src={src}
            alt={sticker.image?.alt ?? ""}
            fill
            sizes={sizes}
            draggable={false}
            className="pointer-events-none object-cover select-none"
            style={{ objectPosition: imagePosition(sticker.image) }}
          />
        ) : sticker.kind === "eyes" ? (
          <span className="flex w-full flex-col items-center gap-1">
            <GooglyEyes className="w-[62%]" />
            {sticker.label && <span className="font-heading text-[clamp(0.8rem,1.3vw,1.1rem)] leading-none font-bold">{sticker.label}</span>}
          </span>
        ) : (
          <span className="px-[16%] text-center font-heading text-[clamp(0.85rem,1.5vw,1.35rem)] leading-[1.05] font-extrabold tracking-tight">{sticker.label}</span>
        )}
      </span>
    </span>
  );
}
