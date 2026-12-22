"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import { imagePosition, imageSrc } from "@/(core)/sanity/lib/image";
import { gsap } from "@/components/animation/gsap";
import { useGsap } from "@/components/animation/useGsap";
import { HeartDoodle } from "@/components/icons/Doodles";
import { CtaButton } from "@/components/ui/CtaButton";
import { sectionTone } from "@/components/ui/sectionTone";
import type { TestimonialsStoryData } from "@/types/sections/testimonials-story";

// Highlighter colour that shows on each background
const marks = { page: "from-surface-alt to-surface-alt", tinted: "from-accent/25 to-accent/25", dark: "from-accent/60 to-accent/60" };

// Text running around a circle, spinning slowly (faster under the pointer)
function SpinningBadge({ text }: { text: string }) {
  const id = useId().replace(/:/g, "");
  const words = `${text.trim()} `.repeat(Math.max(1, Math.round(28 / Math.max(text.trim().length, 1))));
  return (
    <span data-badge className="absolute -right-6 -bottom-6 z-10 grid size-32 place-items-center rounded-full bg-accent text-accent-fg shadow-xl md:-right-10 md:size-40">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-[spin_16s_linear_infinite] motion-reduce:animate-none" aria-hidden>
        <defs>
          <path id={id} d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
        </defs>
        <text className="fill-current font-heading text-[10.5px] font-bold tracking-[0.18em] uppercase">
          <textPath href={`#${id}`} textLength="230">
            {words}
          </textPath>
        </text>
      </svg>
      <HeartDoodle className="size-9 transition-transform duration-500 group-hover:scale-125 md:size-11" />
    </span>
  );
}

export function TestimonialsStorySection({ eyebrow, heading, story, body, badgeText, cta, imageSide = "left", tone = "page" }: TestimonialsStoryData) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(ref, (el, { reducedMotion }) => {
    if (reducedMotion) return;
    const q = gsap.utils.selector(el);
    // Highlighter swipe across the quote, line by line
    gsap.to(q("[data-mark]"), { backgroundSize: "100% 42%", duration: 1.4, ease: "power2.inOut", scrollTrigger: { trigger: q("[data-mark]")[0], start: "top 75%", once: true } });
    // The photo drifts inside its arch
    gsap.fromTo(q("[data-photo]"), { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(q("[data-chip]"), { y: 30, opacity: 0, rotation: () => gsap.utils.random(-15, 15), stagger: 0.1, duration: 0.8, ease: "back.out(2)", scrollTrigger: { trigger: el, start: "top 60%", once: true } });
  }, [story?._id]);

  if (!story?.quote) return null;
  const src = imageSrc(story.photo, 1200);

  return (
    <div ref={ref} className={`overflow-x-clip ${sectionTone[tone]}`}>
      <div className="container-site grid items-center gap-14 md:grid-cols-2 md:gap-16 lg:gap-24">
        <div className={`group relative mx-auto w-full max-w-md ${imageSide === "right" ? "md:order-2" : ""}`}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-card bg-surface-alt">
            {src && (
              <Image
                data-photo
                src={src}
                alt={story.photo?.alt ?? story.name}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="scale-[1.18] object-cover"
                style={{ objectPosition: imagePosition(story.photo) }}
              />
            )}
          </div>
          {badgeText && <SpinningBadge text={badgeText} />}
        </div>

        <div>
          {eyebrow && <p className="eyebrow mb-4 text-accent">{eyebrow}</p>}
          {heading && <h2 className="mb-8 text-3xl leading-tight tracking-tight whitespace-pre-line text-inherit md:text-4xl">{heading}</h2>}
          <blockquote className="font-heading text-3xl leading-[1.18] font-bold tracking-tight text-inherit md:text-[2.6rem]">
            <span
              data-mark
              className={`bg-linear-to-r box-decoration-clone ${marks[tone]} bg-[length:0%_42%] bg-bottom-left bg-no-repeat motion-reduce:bg-[length:100%_42%]`}
            >
              &ldquo;{story.quote}&rdquo;
            </span>
          </blockquote>
          <p className="mt-8 text-base">
            <span className="font-semibold">{story.name}</span>
            {(story.role || story.company) && <span className="opacity-70">, {[story.role, story.company].filter(Boolean).join(" at ")}</span>}
          </p>
          {body && <p className="mt-5 max-w-lg text-lg leading-relaxed opacity-80">{body}</p>}

          {story.stats?.length ? (
            <ul className="mt-8 flex flex-wrap gap-3">
              {story.stats.map((stat, i) => (
                <li key={stat._key ?? i} data-chip className={`rounded-button px-5 py-3 ${i % 2 ? "bg-surface-inverse text-fg-inverse" : "bg-accent text-accent-fg"}`}>
                  <span className="font-heading text-xl font-extrabold">{stat.value}</span>
                  {stat.label && <span className="ml-2 text-sm opacity-85">{stat.label}</span>}
                </li>
              ))}
            </ul>
          ) : null}

          {cta && <CtaButton cta={cta} className="mt-10" />}
        </div>
      </div>
    </div>
  );
}
