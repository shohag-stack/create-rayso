"use client";

import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// GSAP with the plugins the template uses, registered once in the browser
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin);

export { Draggable, gsap, ScrollTrigger };

// Decorative motion only runs for people who haven't asked their system for less of it
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
