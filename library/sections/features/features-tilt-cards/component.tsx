"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { linkHref, linkTarget } from "@/(core)/lib/link";
import { imagePosition, imageSrc } from "@/(core)/sanity/lib/image";
import { gsap } from "@/components/animation/gsap";
import { useGsap } from "@/components/animation/useGsap";
import { IconByName } from "@/components/ui/IconByName";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionTone } from "@/components/ui/sectionTone";
import { tint } from "@/components/ui/tint";
import type { FeaturesTiltCardsData } from "@/types/sections/features-tilt-cards";

const columns = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" };
// Resting tilt of each card, in degrees
const tilts = [-2, 1.5, -1, 2];

export function FeaturesTiltCardsSection({ eyebrow, heading, headingAccent, body, cards, align = "left", tone = "page" }: FeaturesTiltCardsData) {
  const ref = useRef<HTMLDivElement>(null);
  const list = (cards ?? []).slice(0, 4);
  const count = Math.min(Math.max(list.length, 2), 4) as 2 | 3 | 4;

  useGsap(ref, (el, { reducedMotion }) => {
    if (reducedMotion) return;
    const items = gsap.utils.toArray<HTMLElement>("[data-card]", el);
    gsap.set(items, { rotation: (i) => tilts[i % tilts.length], transformPerspective: 900 });

    // Dealt in like playing cards
    gsap.from(items, {
      y: 120,
      rotation: (i) => tilts[i % tilts.length] * 6,
      opacity: 0,
      duration: 1,
      ease: "back.out(1.4)",
      stagger: 0.12,
      scrollTrigger: { trigger: el, start: "top 70%", once: true },
    });

    // 3D tilt and shine under the pointer (not on touch screens)
    if (!window.matchMedia("(hover: hover)").matches) return;
    const offs = items.map((card, i) => {
      const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" });
      const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const box = card.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width;
        const y = (e.clientY - box.top) / box.height;
        rx((0.5 - y) * 14);
        ry((x - 0.5) * 16);
        card.style.setProperty("--shine-x", `${x * 100}%`);
        card.style.setProperty("--shine-y", `${y * 100}%`);
      };
      const enter = () => gsap.to(card, { rotation: 0, y: -10, scale: 1.02, duration: 0.5, ease: "power3.out" });
      const leave = () => {
        rx(0);
        ry(0);
        gsap.to(card, { rotation: tilts[i % tilts.length], y: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, 0.5)" });
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointerleave", leave);
      return () => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerenter", enter);
        card.removeEventListener("pointerleave", leave);
      };
    });
    return () => offs.forEach((off) => off());
  }, [list.length]);

  if (list.length < 2) return null;

  return (
    <div ref={ref} className={`overflow-x-clip ${sectionTone[tone]}`}>
      <div className="container-site">
        <SectionHeading eyebrow={eyebrow} heading={heading} headingAccent={headingAccent} body={body} align={align} />

        <div className={`mt-14 grid gap-6 md:mt-20 lg:gap-8 ${columns[count]}`}>
          {list.map((card, i) => {
            const href = linkHref(card.link);
            const src = imageSrc(card.image, 900);
            return (
              <article
                key={card._key ?? i}
                data-card
                className={`group relative flex flex-col overflow-hidden rounded-card p-7 shadow-[0_30px_60px_-35px_rgb(0_0_0/0.45)] will-change-transform md:p-8 ${tint[card.tint ?? "soft"]}`}
              >
                {/* Shine that follows the pointer */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: "radial-gradient(circle at var(--shine-x, 50%) var(--shine-y, 50%), rgb(255 255 255 / 0.35), transparent 45%)" }}
                />
                <div className="flex items-start justify-between gap-4">
                  {card.icon ? (
                    <span aria-hidden className="grid size-14 -rotate-6 place-items-center rounded-full bg-on-media text-on-media-fg shadow-md transition-transform duration-500 group-hover:rotate-12">
                      <IconByName name={card.icon} className="size-6" />
                    </span>
                  ) : (
                    <span />
                  )}
                  {card.tag && <span className="rounded-button border border-current/25 px-3 py-1 text-xs font-semibold tracking-wide uppercase">{card.tag}</span>}
                </div>

                <h3 className="mt-10 text-3xl leading-none font-extrabold tracking-tight text-inherit md:text-4xl">{card.title}</h3>
                {card.body && <p className="mt-4 text-base leading-relaxed opacity-80">{card.body}</p>}

                {src && (
                  <div className="relative mt-8 aspect-4/3 overflow-hidden rounded-[calc(var(--radius-card)*0.6)]">
                    <Image
                      src={src}
                      alt={card.image?.alt ?? ""}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: imagePosition(card.image) }}
                    />
                  </div>
                )}

                {href && (
                  <Link
                    href={href}
                    {...linkTarget(card.link)}
                    className="mt-auto flex items-center gap-2 pt-8 text-sm font-semibold no-underline after:absolute after:inset-0 after:content-['']"
                  >
                    {card.linkLabel ?? card.title}
                    <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
