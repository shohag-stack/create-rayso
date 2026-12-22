"use client";

import { Fragment, useRef, useState } from "react";
import { burstConfetti } from "@/components/animation/confetti";
import { gsap } from "@/components/animation/gsap";
import { useGsap } from "@/components/animation/useGsap";
import { FlowerDoodle, HeartDoodle, SmileDoodle, SparkleDoodle, StarDoodle } from "@/components/icons/Doodles";
import { CtaButton } from "@/components/ui/CtaButton";
import { tint as tints } from "@/components/ui/tint";
import type { CtaConfettiData } from "@/types/sections/cta-confetti";

// Doodles around the panel edge: drawing, position, size and how much they follow the pointer
const floaters = [
  { Mark: StarDoodle, at: "left-[6%] top-[14%]", size: "size-10 md:size-14", depth: 30 },
  { Mark: HeartDoodle, at: "right-[8%] top-[18%]", size: "size-9 md:size-12", depth: -24 },
  { Mark: SmileDoodle, at: "left-[10%] bottom-[16%]", size: "size-10 md:size-14", depth: -36 },
  { Mark: FlowerDoodle, at: "right-[12%] bottom-[12%]", size: "size-12 md:size-16", depth: 40 },
  { Mark: SparkleDoodle, at: "left-[45%] top-[7%]", size: "size-7 md:size-9", depth: 18 },
];

export function CtaConfettiSection({ eyebrow, heading, body, ctas, highFive, tint = "accent" }: CtaConfettiData) {
  const ref = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(highFive?.startCount ?? 0);
  const [reply, setReply] = useState<number | null>(null);
  const replies = (highFive?.replies ?? []).filter(Boolean);
  const panel = tints[tint];

  useGsap(ref, (el, { reducedMotion }) => {
    if (reducedMotion) return;
    const q = gsap.utils.selector(el);
    gsap.from(q("[data-word]"), { yPercent: 100, rotation: () => gsap.utils.random(-12, 12), opacity: 0, stagger: 0.05, duration: 0.8, ease: "back.out(2)", scrollTrigger: { trigger: el, start: "top 70%", once: true } });
    q("[data-floater]").forEach((node, i) => gsap.to(node, { rotation: i % 2 ? 20 : -20, y: i % 2 ? 8 : -8, duration: 2 + i * 0.4, yoyo: true, repeat: -1, ease: "sine.inOut" }));

    const movers = q("[data-depth]").map((node) => ({ depth: Number((node as HTMLElement).dataset.depth), x: gsap.quickTo(node, "x", { duration: 1, ease: "power3.out" }), y: gsap.quickTo(node, "y", { duration: 1, ease: "power3.out" }) }));
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const dx = (e.clientX - box.left) / box.width - 0.5;
      const dy = (e.clientY - box.top) / box.height - 0.5;
      movers.forEach((m) => {
        m.x(dx * m.depth);
        m.y(dy * m.depth);
      });
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);

  const highFiveNow = (e: React.MouseEvent<HTMLButtonElement>) => {
    burstConfetti(e.currentTarget);
    setCount((c) => c + 1);
    if (replies.length) setReply((r) => (r === null ? 0 : (r + 1) % replies.length));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(e.currentTarget, { scale: 0.85, rotation: -8 }, { scale: 1, rotation: 0, duration: 0.8, ease: "elastic.out(1.3, 0.35)" });
    if (counter.current) gsap.fromTo(counter.current, { y: -10, scale: 1.4 }, { y: 0, scale: 1, duration: 0.6, ease: "back.out(3)" });
    requestAnimationFrame(() => {
      if (bubble.current) gsap.fromTo(bubble.current, { scale: 0.4, opacity: 0, rotation: -10 }, { scale: 1, opacity: 1, rotation: -3, duration: 0.6, ease: "back.out(2.5)" });
    });
  };

  const lines = heading.split("\n");

  return (
    <div ref={ref} className="section-gap">
      <div className="container-site">
        <div className={`relative isolate overflow-hidden rounded-card px-6 py-20 text-center md:px-16 md:py-28 ${panel}`}>
          {floaters.map(({ Mark, at, size, depth }, i) => (
            <span key={i} aria-hidden data-depth={depth} className={`pointer-events-none absolute -z-10 ${at}`}>
              <span data-floater className="block opacity-70">
                <Mark className={size} />
              </span>
            </span>
          ))}

          {eyebrow && <p className="eyebrow mb-6 opacity-80">{eyebrow}</p>}
          <h2 className="mx-auto max-w-5xl text-5xl leading-[0.95] font-extrabold tracking-[-0.04em] text-inherit md:text-7xl lg:text-8xl">
            {lines.map((line, li) => (
              <span key={li} className="block overflow-hidden pb-[0.08em]">
                {line.split(" ").map((word, wi, words) => (
                  <Fragment key={wi}>
                    {/* GSAP moves the outer span; the hover wobble is a CSS transition on the inner one, so they don't fight */}
                    <span data-word className="inline-block">
                      <span className="inline-block transition-transform duration-300 ease-out hover:-translate-y-2 hover:-rotate-6">{word}</span>
                    </span>
                    {wi < words.length - 1 && " "}
                  </Fragment>
                ))}
              </span>
            ))}
          </h2>
          {body && <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed opacity-85 md:text-xl">{body}</p>}

          {(ctas?.length || highFive) && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              {ctas?.map((cta, i) => (
                <CtaButton key={cta._key ?? i} cta={cta} />
              ))}
              {highFive && (
                <span className="relative inline-flex">
                  <button type="button" onClick={highFiveNow} className="btn btn-secondary gap-3 select-none">
                    <span aria-hidden className="text-lg leading-none">✋</span>
                    {highFive.label ?? "Send a high five"}
                  </button>
                  {reply !== null && replies[reply] && (
                    <span
                      ref={bubble}
                      key={reply}
                      role="status"
                      className="absolute -top-14 left-1/2 -translate-x-1/2 -rotate-3 rounded-2xl bg-on-media px-4 py-2 text-sm font-semibold whitespace-nowrap text-on-media-fg shadow-lg after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-on-media after:content-['']"
                    >
                      {replies[reply]}
                    </span>
                  )}
                </span>
              )}
            </div>
          )}

          {highFive && (
            <p className="mt-6 text-sm opacity-80">
              <span ref={counter} className="inline-block font-heading text-base font-bold tabular-nums">
                {count.toLocaleString("en-US")}
              </span>{" "}
              {highFive.countLabel ?? "high fives and counting"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
