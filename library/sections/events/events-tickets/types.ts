import type { Cta, SanityLink, SectionHeading, SectionTone, Tint } from "@/types/sanity";

export interface EventTicket {
  _key?: string;
  title: string;
  date: string;
  time?: string;
  location?: string;
  format?: "online" | "in-person";
  price?: string;
  buttonLabel?: string;
  link?: SanityLink;
  tint?: Tint;
}

export interface EventsTicketsData extends SectionHeading {
  _type: "eventsTickets";
  _key: string;
  anchor?: string;
  events?: EventTicket[];
  showFilters?: boolean;
  filterLabels?: { all?: string; online?: string; inPerson?: string };
  cta?: Cta;
  tone?: SectionTone;
}
