import type { DoodleName } from "@/components/icons/Doodles";

export interface TickerTapeData {
  _type: "tickerTape";
  _key: string;
  anchor?: string;
  items?: string[];
  secondItems?: string[];
  mark?: DoodleName;
  layout?: "crossed" | "single";
  speed?: "slow" | "normal" | "fast";
}
