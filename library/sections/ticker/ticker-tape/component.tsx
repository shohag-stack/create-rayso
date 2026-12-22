"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/components/animation/gsap";
import { useGsap } from "@/components/animation/useGsap";
import { doodles } from "@/components/icons/Doodles";
import type { TickerTapeData } from "@/types/sections/ticker-tape";

// Seconds for one full loop of the words
const durations = { slow: 48, normal: 32, fast: 20 };

function Tape({ items, mark, className }: { items: string[]; mark: TickerTapeData["mark"]; className: string }) {
  const Mark = doodles[mark ?? "star"] ?? doodles.star;
  // Two identical halves, so moving by half the width loops without a jump
  const run = (copy: number) => (
    <div aria-hidden={copy > 0 || undefined} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="px-6 font-heading text-3xl font-extrabold tracking-tight whitespace-nowrap md:px-9 md:text-5xl">{item}</span>
          <Mark className="size-7 shrink-0 md:size-9" />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`w-[110%] -translate-x-[5%] overflow-hidden py-4 md:py-6 ${className}`}>
      <div data-track className="flex w-max">
        {run(0)}
        {run(1)}
        {run(2)}
        {run(3)}
      </div>
    </div>
  );
}

export function TickerTapeSection({ items, secondItems, mark = "star", layout = "crossed", speed = "normal" }: TickerTapeData) {
  const ref = useRef<HTMLDivElement>(null);
  const front = (items ?? []).filter(Boolean);
  const back = (secondItems ?? []).filter(Boolean).length ? secondItems!.filter(Boolean) : front;
  const crossed = layout === "crossed";

  useGsap(ref, (el, { reducedMotion }) => {
    if (reducedMotion) return;
    const tracks = gsap.utils.toArray<HTMLElement>("[data-track]", el);
    const loops = tracks.map((track, i) =>
      gsap.fromTo(track, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: durations[speed], ease: "none", repeat: -1 })
    );

    // Scrolling pushes the tapes along: faster with speed, and backwards when scrolling up
    let direction = 1;
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate(self) {
        if (self.direction !== direction) direction = self.direction;
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5);
        loops.forEach((loop) => {
          gsap.to(loop, { timeScale: boost * direction, duration: 0.2, overwrite: true });
          gsap.to(loop, { timeScale: direction, duration: 1.2, delay: 0.25, overwrite: false });
        });
      },
    });

    // Slow right down under the pointer, so people can read
    const slow = () => loops.forEach((loop) => gsap.to(loop, { timeScale: 0.2 * direction, duration: 0.5, overwrite: true }));
    const resume = () => loops.forEach((loop) => gsap.to(loop, { timeScale: direction, duration: 0.6, overwrite: true }));
    el.addEventListener("pointerenter", slow);
    el.addEventListener("pointerleave", resume);
    return () => {
      trigger.kill();
      el.removeEventListener("pointerenter", slow);
      el.removeEventListener("pointerleave", resume);
    };
  }, [front.length, back.length, speed]);

  if (front.length < 2) return null;

  return (
    <div ref={ref} className={`relative overflow-hidden ${crossed ? "py-16 md:py-24" : "py-10 md:py-14"}`}>
      <p className="sr-only">{front.join(", ")}</p>
      <div aria-hidden className="relative">
        {crossed && <Tape items={back} mark={mark} className="absolute inset-x-0 top-1/2 -translate-y-1/2 rotate-[3deg] bg-surface-inverse text-fg-inverse" />}
        <Tape items={front} mark={mark} className="relative -rotate-[2.5deg] bg-accent text-accent-fg shadow-[0_18px_40px_-18px_rgb(0_0_0/0.45)]" />
      </div>
    </div>
  );
}
