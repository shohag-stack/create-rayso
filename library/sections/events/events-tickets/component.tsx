"use client";

import { ArrowRight, Clock, MapPin, Wifi } from "lucide-react";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { linkHref, linkTarget } from "@/(core)/lib/link";
import { gsap } from "@/components/animation/gsap";
import { useGsap } from "@/components/animation/useGsap";
import { CtaButton } from "@/components/ui/CtaButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionTone } from "@/components/ui/sectionTone";
import { tint } from "@/components/ui/tint";
import type { EventTicket, EventsTicketsData } from "@/types/sections/events-tickets";

type Filter = "all" | "online" | "in-person";

// The notches of the perforation take the section's background colour
const notch = { page: "bg-surface", tinted: "bg-surface-alt", dark: "bg-surface-inverse" };
const ticketBody = { page: "bg-on-media text-fg", tinted: "bg-on-media text-fg", dark: "bg-surface text-fg" };

const day = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { day: "numeric", timeZone: "UTC" });
const month = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
const weekday = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });

function Ticket({ event, tone }: { event: EventTicket; tone: keyof typeof notch }) {
  const href = linkHref(event.link);
  return (
    // GSAP animates the wrapper; the hover lift is a CSS transition on the ticket itself
    <div data-ticket>
    <article className="group relative flex min-h-48 transition-transform duration-500 ease-out hover:-translate-y-1.5 hover:-rotate-1">
      {/* Stub with the date */}
      <div className={`relative flex w-24 shrink-0 flex-col items-center justify-center rounded-l-card px-2 py-6 shadow-[0_20px_40px_-30px_rgb(0_0_0/0.5)] text-center transition-transform duration-500 group-hover:-translate-x-1 group-hover:-rotate-3 md:w-36 ${tint[event.tint ?? "accent"]}`}>
        <span className="text-xs font-semibold tracking-[0.2em] uppercase opacity-80">{month(event.date)}</span>
        <span className="font-heading text-5xl leading-none font-extrabold tracking-tighter md:text-7xl">{day(event.date)}</span>
        <span className="mt-1 text-xs font-medium opacity-80">{weekday(event.date)}</span>
      </div>

      {/* Perforation */}
      <div aria-hidden className={`relative w-0 border-l-2 border-dashed border-fg/20 ${ticketBody[tone]}`}>
        <span className={`absolute -top-3 -left-3 size-6 rounded-full ${notch[tone]}`} />
        <span className={`absolute -bottom-3 -left-3 size-6 rounded-full ${notch[tone]}`} />
      </div>

      <div className={`flex min-w-0 grow flex-col rounded-r-card p-5 shadow-[0_20px_40px_-30px_rgb(0_0_0/0.5)] md:p-7 ${ticketBody[tone]}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-button border border-fg/15 px-3 py-1 text-xs font-semibold">
            {event.format === "online" ? <Wifi aria-hidden className="size-3.5" /> : <MapPin aria-hidden className="size-3.5" />}
            {event.format === "online" ? "Online" : "In person"}
          </span>
          {event.price && <span className="rounded-button bg-surface-inverse px-3 py-1 text-xs font-semibold text-fg-inverse">{event.price}</span>}
        </div>
        <h3 className="mt-4 text-xl leading-tight font-bold tracking-tight md:text-2xl">{event.title}</h3>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-fg-muted">
          {event.time && (
            <span className="inline-flex items-center gap-1.5">
              <Clock aria-hidden className="size-4" />
              {event.time}
            </span>
          )}
          {event.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden className="size-4" />
              {event.location}
            </span>
          )}
        </div>
        {href && (
          <div className="mt-auto pt-5">
            <Link href={href} {...linkTarget(event.link)} className="btn btn-primary px-6 py-2.5">
              {event.buttonLabel ?? "Register"}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </article>
    </div>
  );
}

export function EventsTicketsSection({ eyebrow, heading, headingAccent, body, events, showFilters = true, filterLabels, cta, tone = "page" }: EventsTicketsData) {
  const ref = useRef<HTMLDivElement>(null);
  const pills = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const list = (events ?? []).filter((e) => e?.title && e.date);
  const hasBoth = list.some((e) => e.format === "online") && list.some((e) => e.format !== "online");
  const shown = list.filter((e) => filter === "all" || (filter === "online" ? e.format === "online" : e.format !== "online"));
  const options: [Filter, string][] = [
    ["all", filterLabels?.all ?? "All events"],
    ["online", filterLabels?.online ?? "Online"],
    ["in-person", filterLabels?.inPerson ?? "In person"],
  ];

  // Tickets are dealt in once on scroll
  useGsap(ref, (el, { reducedMotion }) => {
    if (reducedMotion) return;
    gsap.from(gsap.utils.toArray("[data-ticket]", el), { y: 60, opacity: 0, rotation: () => gsap.utils.random(-6, 6), stagger: 0.1, duration: 0.9, ease: "back.out(1.6)", scrollTrigger: { trigger: el, start: "top 70%", once: true } });
  }, []);

  // The highlight slides to the picked pill, and the new tickets pop in
  useLayoutEffect(() => {
    const wrap = pills.current;
    const active = wrap?.querySelector<HTMLElement>(`[data-filter="${filter}"]`);
    const blob = wrap?.querySelector<HTMLElement>("[data-blob]");
    if (!wrap || !active || !blob) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(blob, { x: active.offsetLeft, width: active.offsetWidth, duration: reduce ? 0 : 0.55, ease: "back.out(1.6)" });
  }, [filter, hasBoth]);

  const pick = (next: Filter) => {
    setFilter(next);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    requestAnimationFrame(() => {
      const tickets = ref.current?.querySelectorAll("[data-ticket]");
      if (tickets?.length) gsap.fromTo(tickets, { scale: 0.9, opacity: 0, y: 20 }, { scale: 1, opacity: 1, y: 0, stagger: 0.06, duration: 0.6, ease: "back.out(1.8)" });
    });
  };

  if (!list.length) return null;

  return (
    <div ref={ref} className={`overflow-x-clip ${sectionTone[tone]}`}>
      <div className="container-site">
        <SectionHeading eyebrow={eyebrow} heading={heading} headingAccent={headingAccent} body={body}>
          {showFilters && hasBoth && (
            <div ref={pills} role="group" aria-label="Filter events" className="relative inline-flex shrink-0 self-start rounded-button border border-current/15 p-1 md:self-auto">
              <span data-blob aria-hidden className="absolute top-1 bottom-1 left-0 rounded-button bg-accent" />
              {options.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  data-filter={value}
                  aria-pressed={filter === value}
                  onClick={() => pick(value)}
                  className={`relative cursor-pointer rounded-button px-4 py-2 text-sm font-semibold transition-colors duration-300 md:px-5 ${filter === value ? "text-accent-fg" : ""}`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </SectionHeading>

        <div className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-2">
          {shown.map((event, i) => (
            <Ticket key={event._key ?? `${event.title}-${i}`} event={event} tone={tone} />
          ))}
        </div>

        {cta && (
          <div className="mt-12 flex justify-center">
            <CtaButton cta={cta} />
          </div>
        )}
      </div>
    </div>
  );
}
