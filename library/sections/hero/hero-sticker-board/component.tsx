"use client";

import { useRef } from "react";
import { Draggable, gsap } from "@/components/animation/gsap";
import { useGsap } from "@/components/animation/useGsap";
import { CurlyArrow, Squiggle } from "@/components/icons/Doodles";
import { CtaButton } from "@/components/ui/CtaButton";
import { Sticker } from "@/components/ui/playful/Sticker";
import type { HeroStickerBoardData } from "@/types/sections/hero-sticker-board";

// Where stickers sit on wide screens, in order: position, tilt and width
const slots = [
  { at: "left-[4%] top-[17%]", tilt: -10, size: "w-36 lg:w-48" },
  { at: "right-[5%] top-[15%]", tilt: 8, size: "w-32 lg:w-44" },
  { at: "left-[11%] bottom-[9%]", tilt: 6, size: "w-32 lg:w-40" },
  { at: "right-[10%] bottom-[11%]", tilt: -7, size: "w-36 lg:w-48" },
  { at: "left-[25%] top-[9%]", tilt: 12, size: "w-20 lg:w-28" },
  { at: "right-[29%] bottom-[4%]", tilt: -12, size: "w-20 lg:w-28" },
  { at: "left-[2%] top-[50%]", tilt: 4, size: "w-24 lg:w-32" },
];
const phoneTilts = [-8, 6, -4, 9];

export function HeroStickerBoardSection({ badge, heading, rotatingWords, body, ctas, stickers, hint, size = "full" }: HeroStickerBoardData) {
  const ref = useRef<HTMLDivElement>(null);
  const words = (rotatingWords ?? []).filter(Boolean);
  const list = (stickers ?? []).slice(0, slots.length);

  useGsap(ref, (el, { reducedMotion }) => {
    const q = gsap.utils.selector(el);

    // Stickers can always be dragged and thrown; a tap gives them a squish
    Draggable.create(q("[data-drag]"), {
      type: "x,y",
      inertia: true,
      bounds: el,
      zIndexBoost: true,
      minimumMovement: 4,
      onPress() {
        gsap.to(this.target, { scale: 1.12, duration: 0.25, ease: "power2.out" });
      },
      onRelease() {
        gsap.to(this.target, { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)" });
      },
      onClick() {
        gsap.fromTo(this.target, { scaleX: 1.2, scaleY: 0.82 }, { scaleX: 1, scaleY: 1, duration: 0.9, ease: "elastic.out(1.2, 0.3)" });
      },
    });

    if (reducedMotion) return;

    // Entrance: text rises, stickers pop on like they were slapped down
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(q("[data-reveal]"), { y: 50, opacity: 0, duration: 0.9, stagger: 0.09 })
      .from(q("[data-pop]"), { scale: 0, rotation: () => gsap.utils.random(-50, 50), duration: 1, ease: "back.out(2.2)", stagger: 0.07 }, 0.25)
      .fromTo(q("[data-squiggle] path"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, 0.6)
      .from(q("[data-hint]"), { opacity: 0, y: 12, rotation: 6, duration: 0.6 }, 1.4);

    // Idle bobbing, each at its own pace
    q("[data-float]").forEach((node, i) => {
      gsap.to(node, { y: i % 2 ? 9 : -9, rotation: i % 2 ? 2.5 : -2.5, duration: 2.2 + (i % 4) * 0.45, yoyo: true, repeat: -1, ease: "sine.inOut" });
    });

    // The whole sticker layer leans away from the pointer a little
    const layer = q("[data-layer]")[0];
    let onMove: ((e: PointerEvent) => void) | undefined;
    if (layer) {
      const toX = gsap.quickTo(layer, "x", { duration: 0.9, ease: "power3.out" });
      const toY = gsap.quickTo(layer, "y", { duration: 0.9, ease: "power3.out" });
      onMove = (e) => {
        toX((e.clientX / window.innerWidth - 0.5) * -26);
        toY((e.clientY / window.innerHeight - 0.5) * -18);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
    }

    // The last line swaps words, redrawing the squiggle each time
    const items = q("[data-word]");
    if (items.length > 1) {
      gsap.set(items.slice(1), { yPercent: 110, opacity: 0 });
      const tl = gsap.timeline({ repeat: -1, delay: 1.6 });
      items.forEach((item, i) => {
        const next = items[(i + 1) % items.length];
        tl.to(item, { yPercent: -110, opacity: 0, rotation: -5, duration: 0.45, ease: "power3.in" }, "+=1.9")
          .fromTo(next, { yPercent: 110, opacity: 0, rotation: 5 }, { yPercent: 0, opacity: 1, rotation: 0, duration: 0.75, ease: "back.out(1.7)", immediateRender: false }, "-=0.12")
          .fromTo(q("[data-squiggle] path"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: "power2.out", immediateRender: false }, "<0.1");
      });
    }

    return () => {
      if (onMove) window.removeEventListener("pointermove", onMove);
    };
  }, [words.length, list.length]);

  return (
    <div
      ref={ref}
      className={`relative isolate flex flex-col overflow-hidden pt-[var(--spacing-navbar)] text-fg ${size === "full" ? "min-h-svh" : "min-h-[78svh]"}`}
    >
      {/* Soft colour behind everything */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 -z-10 size-[42rem] rounded-full bg-accent/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-52 -left-40 -z-10 size-[38rem] rounded-full bg-surface-alt blur-3xl" />

      {list.length > 0 && (
        <div data-layer className="pointer-events-none absolute inset-0 z-20 hidden md:block">
          {list.map((sticker, i) => (
            <div key={sticker._key ?? i} className={`absolute ${slots[i].at}`} style={{ rotate: `${slots[i].tilt}deg` }}>
              <div data-drag className="pointer-events-auto cursor-grab touch-none active:cursor-grabbing">
                <div data-pop>
                  <div data-float>
                    <Sticker sticker={sticker} className={slots[i].size} sizes="(min-width: 1024px) 200px, 150px" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="container-site relative z-10 flex grow flex-col items-center justify-center py-16 text-center md:py-24">
        {badge && (
          <p data-reveal className="mb-8 inline-flex items-center gap-2.5 rounded-button border border-fg/10 bg-surface-alt px-4 py-2 text-sm font-medium text-fg">
            <span aria-hidden className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
            </span>
            {badge}
          </p>
        )}

        <h1 className={`max-w-6xl leading-[0.92] font-extrabold tracking-[-0.045em] text-fg ${size === "full" ? "text-[13vw] md:text-[8vw] xl:text-[7rem]" : "max-w-4xl text-[11vw] md:text-[6vw] xl:text-[5.25rem]"}`}>
          <span data-reveal className="block whitespace-pre-line">
            {heading}
          </span>
          {words.length > 0 && (
            <span data-reveal className="relative mt-[0.06em] inline-block pb-[0.14em]">
              <span className="sr-only">{words[0]}</span>
              <span aria-hidden className="inline-grid overflow-hidden py-[0.04em] text-accent">
                {words.map((word, i) => (
                  <span key={i} data-word className="block whitespace-nowrap [grid-area:1/1]">
                    {word}
                  </span>
                ))}
              </span>
              <span data-squiggle className="absolute inset-x-[4%] bottom-0 block h-[0.16em] text-fg [&_path]:[stroke-dasharray:1]">
                <Squiggle className="size-full" />
              </span>
            </span>
          )}
        </h1>

        {body && (
          <p data-reveal className="mt-8 max-w-xl text-lg leading-relaxed text-fg-muted md:text-xl">
            {body}
          </p>
        )}

        {ctas?.length ? (
          <div data-reveal className="mt-10 flex flex-wrap justify-center gap-3">
            {ctas.map((cta, i) => (
              <CtaButton key={cta._key ?? i} cta={cta} />
            ))}
          </div>
        ) : null}

        {/* Phones: the first four stickers in a row under the buttons */}
        {list.length > 0 && (
          <div className="mt-14 flex justify-center md:hidden">
            {list.slice(0, 4).map((sticker, i) => (
              <div key={sticker._key ?? i} className="-mx-1.5" style={{ rotate: `${phoneTilts[i]}deg` }}>
                <div data-drag className="touch-none">
                  <div data-pop>
                    <div data-float>
                      <Sticker sticker={sticker} className="w-[5.5rem]" sizes="96px" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {hint && list.length > 0 && (
        <p data-hint aria-hidden className="pointer-events-none absolute top-[44%] right-[3%] z-30 hidden max-w-44 rotate-6 flex-col items-end gap-1 text-right font-heading text-base leading-tight font-semibold text-fg lg:flex">
          <CurlyArrow className="w-12 -scale-x-100 rotate-[150deg] text-accent" />
          {hint}
        </p>
      )}
    </div>
  );
}
