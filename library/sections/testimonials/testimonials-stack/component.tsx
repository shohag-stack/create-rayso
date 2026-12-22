"use client";

import { ArrowLeft, ArrowRight, Hand } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { imagePosition, imageSrc } from "@/(core)/sanity/lib/image";
import { Draggable, gsap } from "@/components/animation/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionTone } from "@/components/ui/sectionTone";
import { tint } from "@/components/ui/tint";
import type { TestimonialData } from "@/types/documents/testimonial";
import type { Tint } from "@/types/sanity";
import type { TestimonialsStackData } from "@/types/sections/testimonials-stack";

const cardTints: Tint[] = ["alt", "accent", "dark", "soft"];
// How cards further down the stack sit: offset, tilt and size
const pose = (depth: number) => ({
  x: [0, 18, -14, 10][Math.min(depth, 3)],
  y: Math.min(depth, 3) * 14,
  rotation: [0, 4, -5, 2][Math.min(depth, 3)],
  scale: 1 - Math.min(depth, 3) * 0.04,
  opacity: depth > 3 ? 0 : 1,
  zIndex: 50 - depth,
});

function Card({ t, index }: { t: TestimonialData; index: number }) {
  const photo = imageSrc(t.photo, 160);
  return (
    <figure className={`flex size-full flex-col rounded-card p-8 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)] select-none md:p-10 ${tint[cardTints[index % cardTints.length]]}`}>
      <span aria-hidden className="font-heading text-7xl leading-[0.6] font-extrabold opacity-40">&ldquo;</span>
      <blockquote className="mt-4 font-heading text-xl leading-snug font-semibold tracking-tight md:text-2xl">{t.quote}</blockquote>
      <figcaption className="mt-auto flex items-center gap-3 pt-8">
        {photo && (
          <span className="relative size-12 shrink-0 overflow-hidden rounded-full ring-2 ring-current/20">
            <Image src={photo} alt={t.photo?.alt ?? t.name} fill sizes="48px" draggable={false} className="object-cover" style={{ objectPosition: imagePosition(t.photo) }} />
          </span>
        )}
        <span className="text-sm leading-tight">
          <span className="block font-semibold">{t.name}</span>
          {(t.role || t.company) && <span className="block opacity-75">{[t.role, t.company].filter(Boolean).join(", ")}</span>}
        </span>
      </figcaption>
    </figure>
  );
}

export function TestimonialsStackSection({ eyebrow, heading, headingAccent, body, testimonials, hint, tone = "page" }: TestimonialsStackData) {
  const deck = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const [top, setTop] = useState(0);
  const list = (testimonials ?? []).filter((t): t is TestimonialData => Boolean(t?.quote));
  const n = list.length;

  // Fling the top card off to one side, then tuck it in at the back
  const fling = (dir: 1 | -1) => {
    const card = deck.current?.querySelector<HTMLElement>(`[data-index="${top}"]`);
    if (!card || busy.current || n < 2) return;
    busy.current = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(card, {
      x: dir * (card.offsetWidth * 1.15),
      y: -40,
      rotation: dir * 24,
      duration: reduce ? 0 : 0.42,
      ease: "power2.in",
      onComplete: () => setTop((t) => (t + 1) % n),
    });
  };

  // Bring the last card back from the left
  const back = () => {
    if (busy.current || n < 2) return;
    const prev = (top - 1 + n) % n;
    const card = deck.current?.querySelector<HTMLElement>(`[data-index="${prev}"]`);
    if (card) gsap.set(card, { x: -card.offsetWidth * 1.15, rotation: -24, zIndex: 60 });
    setTop(prev);
  };

  // Every time the top card changes: move each card to its place, and let the new top card be dragged
  useEffect(() => {
    const root = deck.current;
    if (!root || !n) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-index]"));
    cards.forEach((card) => {
      const depth = (Number(card.dataset.index) - top + n) % n;
      gsap.set(card, { zIndex: pose(depth).zIndex });
      gsap.to(card, { ...pose(depth), duration: reduce ? 0 : 0.7, ease: "elastic.out(1, 0.75)", onComplete: () => void (busy.current = false) });
    });

    const topCard = cards.find((c) => Number(c.dataset.index) === top);
    if (!topCard || n < 2) return;
    const [drag] = Draggable.create(topCard, {
      type: "x",
      onDrag() {
        gsap.set(topCard, { rotation: this.x / 14 });
      },
      onRelease() {
        if (Math.abs(this.x) > topCard.offsetWidth * 0.28) fling(this.x > 0 ? 1 : -1);
        else gsap.to(topCard, { x: 0, rotation: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" });
      },
    });
    return () => {
      drag.kill();
    };
    // fling reads `top`, which is in the deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [top, n]);

  if (!n) return null;

  return (
    <div className={`overflow-x-clip ${sectionTone[tone]}`}>
      <div className="container-site grid items-center gap-16 md:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div>
          <SectionHeading eyebrow={eyebrow} heading={heading} headingAccent={headingAccent} body={body} />
          {n > 1 && (
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button type="button" onClick={back} aria-label="Previous story" className="grid size-14 cursor-pointer place-items-center rounded-full border-2 border-current transition-transform hover:-rotate-12 active:scale-90">
                <ArrowLeft aria-hidden className="size-5" />
              </button>
              <button type="button" onClick={() => fling(1)} aria-label="Next story" className="grid size-14 cursor-pointer place-items-center rounded-full bg-accent text-accent-fg transition-transform hover:rotate-12 active:scale-90">
                <ArrowRight aria-hidden className="size-5" />
              </button>
              <p aria-live="polite" className="ml-2 font-heading text-lg font-bold tabular-nums">
                {String(top + 1).padStart(2, "0")} <span className="opacity-40">/ {String(n).padStart(2, "0")}</span>
              </p>
              {hint && (
                <p className="flex w-full items-center gap-2 text-sm opacity-70">
                  <Hand aria-hidden className="size-4 origin-bottom animate-wave motion-reduce:animate-none" />
                  {hint}
                </p>
              )}
            </div>
          )}
        </div>

        <div ref={deck} className="relative mx-auto aspect-[4/4.4] w-full max-w-md md:aspect-[4/4.2]">
          {list.map((t, i) => (
            <div key={t._id ?? i} data-index={i} aria-hidden={i !== top} className={`absolute inset-0 ${i === top ? "cursor-grab active:cursor-grabbing" : ""}`}>
              <Card t={t} index={i} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
