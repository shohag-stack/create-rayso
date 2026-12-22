"use client";

import Image from "next/image";
import { useRef } from "react";
import { imagePosition, imageSrc } from "@/(core)/sanity/lib/image";
import { gsap } from "@/components/animation/gsap";
import { useGsap } from "@/components/animation/useGsap";
import { StarDoodle } from "@/components/icons/Doodles";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { shapeProps } from "@/components/ui/playful/shapes";
import { sectionTone } from "@/components/ui/sectionTone";
import { tint } from "@/components/ui/tint";
import type { StatBubble, StatsBubblesData } from "@/types/sections/stats-bubbles";

const decimals = (n: number) => (Number.isInteger(n) ? 0 : String(n).split(".")[1]?.length ?? 0);
const format = (n: number, places: number) => n.toLocaleString("en-US", { minimumFractionDigits: places, maximumFractionDigits: places });
const tilts = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3"];

function Bubble({ stat, index, alone }: { stat: StatBubble; index: number; alone?: boolean }) {
  const shape = shapeProps(stat.shape ?? "blob");
  const spins = stat.shape === "flower" || stat.shape === "burst";
  return (
    <div data-bubble className={`relative aspect-square w-full max-w-80 justify-self-center ${alone ? "col-span-2 max-w-[48%] sm:col-span-1 sm:max-w-80" : ""} ${tilts[index % tilts.length]}`}>
      <div data-shape data-spin={spins || undefined} className={`absolute inset-0 ${shape.className} ${tint[stat.tint ?? "soft"]}`} style={shape.style} />
      <div className={`relative flex size-full flex-col items-center justify-center px-[16%] text-center ${tint[stat.tint ?? "soft"].split(" ").find((c) => c.startsWith("text-"))}`}>
        <p className="font-heading text-4xl leading-none font-extrabold tracking-[-0.05em] sm:text-6xl md:text-7xl">
          {stat.prefix}
          <span data-count={stat.value} data-places={decimals(stat.value)}>
            {format(stat.value, decimals(stat.value))}
          </span>
          {stat.suffix}
        </p>
        {stat.label && <p className="mt-2 text-xs leading-snug font-medium sm:mt-3 sm:text-sm md:text-base">{stat.label}</p>}
      </div>
    </div>
  );
}

export function StatsBubblesSection({ eyebrow, heading, headingAccent, body, stats, quote, tone = "page" }: StatsBubblesData) {
  const ref = useRef<HTMLDivElement>(null);
  const list = (stats ?? []).slice(0, 4);
  const photo = imageSrc(quote?.photo, 200);

  useGsap(ref, (el, { reducedMotion }) => {
    const bubbles = gsap.utils.toArray<HTMLElement>("[data-bubble]", el);

    // A wobble when touched or hovered
    const wobble = (e: Event) => {
      const shape = (e.currentTarget as HTMLElement).querySelector("[data-shape]");
      gsap.fromTo(shape, { scaleX: 1.08, scaleY: 0.93 }, { scaleX: 1, scaleY: 1, duration: 1, ease: "elastic.out(1.1, 0.3)", overwrite: "auto" });
    };
    bubbles.forEach((b) => b.addEventListener("pointerenter", wobble));
    const cleanup = () => bubbles.forEach((b) => b.removeEventListener("pointerenter", wobble));
    if (reducedMotion) return cleanup;

    gsap.from(bubbles, {
      scale: 0.6,
      opacity: 0,
      rotation: () => gsap.utils.random(-20, 20),
      duration: 1.1,
      ease: "back.out(1.8)",
      stagger: 0.12,
      scrollTrigger: { trigger: el, start: "top 75%", once: true },
    });

    gsap.utils.toArray<HTMLElement>("[data-count]", el).forEach((node) => {
      const target = Number(node.dataset.count);
      const places = Number(node.dataset.places);
      const counter = { v: 0 };
      node.textContent = format(0, places);
      gsap.to(counter, {
        v: target,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: { trigger: node, start: "top 85%", once: true },
        onUpdate: () => {
          node.textContent = format(counter.v, places);
        },
      });
    });

    gsap.utils.toArray<HTMLElement>("[data-spin]", el).forEach((node, i) => {
      gsap.to(node, { rotation: i % 2 ? -360 : 360, duration: 40, ease: "none", repeat: -1 });
    });

    return cleanup;
  }, [list.length]);

  if (list.length < 2) return null;
  const hasQuote = Boolean(quote?.text);

  return (
    <div ref={ref} className={`overflow-x-clip ${sectionTone[tone]}`}>
      <div className="container-site">
        <SectionHeading eyebrow={eyebrow} heading={heading} headingAccent={headingAccent} body={body} />

        <div className={`mt-14 grid items-center gap-10 md:mt-20 ${hasQuote ? "lg:grid-cols-[1fr_22rem]" : ""}`}>
          <div className={`grid grid-cols-2 gap-4 sm:gap-8 ${list.length >= 3 && !hasQuote ? "lg:grid-cols-3" : ""} ${list.length === 4 && !hasQuote ? "lg:grid-cols-4" : ""} ${list.length >= 3 && hasQuote ? "md:grid-cols-3" : ""}`}>
            {list.map((stat, i) => (
              <Bubble key={stat._key ?? i} stat={stat} index={i} alone={list.length % 2 === 1 && i === list.length - 1} />
            ))}
          </div>

          {hasQuote && (
            <figure className="relative rotate-1 rounded-card border border-current/10 bg-surface-alt p-8 text-fg shadow-[0_24px_50px_-30px_rgb(0_0_0/0.35)]">
              <StarDoodle className="absolute -top-5 -left-4 size-10 text-accent" />
              <blockquote className="font-heading text-2xl leading-snug font-semibold tracking-tight">&ldquo;{quote!.text}&rdquo;</blockquote>
              {(quote!.name || photo) && (
                <figcaption className="mt-6 flex items-center gap-3">
                  {photo && (
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-full">
                      <Image src={photo} alt={quote!.photo?.alt ?? ""} fill sizes="48px" className="object-cover" style={{ objectPosition: imagePosition(quote!.photo) }} />
                    </span>
                  )}
                  <span className="text-sm leading-tight">
                    {quote!.name && <span className="block font-semibold">{quote!.name}</span>}
                    {quote!.role && <span className="block text-fg-muted">{quote!.role}</span>}
                  </span>
                </figcaption>
              )}
            </figure>
          )}
        </div>
      </div>
    </div>
  );
}
