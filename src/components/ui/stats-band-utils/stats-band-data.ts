export type StatVisual =
  | { kind: "trend"; values: number[] }
  | { kind: "uptime"; days: number[] }
  | { kind: "distribution"; bins: number[]; max: number; marker: number }
  | { kind: "map"; points: [number, number][] };

export interface Stat {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  notation?: "standard" | "compact";
  detail?: string;
  context?: string;
  visual?: StatVisual;
}

export const stats: Stat[] = [
  {
    label: "Core Services",
    value: 5,
    detail: "everyday services at one counter",
    context: "AePS, bill payments, recharges, transfers & travel.",
    visual: {
      kind: "trend",
      values: [1, 1.8, 2.4, 3.1, 3.9, 4.4, 5],
    },
  },
  {
    label: "Onboarding",
    value: 3,
    detail: "steps to open a money point",
    context: "Register shop, complete KYC, activate services.",
    visual: {
      kind: "distribution",
      bins: [22, 54, 86, 100, 72, 46, 30, 20, 14, 10, 8, 6],
      max: 100,
      marker: 36,
    },
  },
  {
    label: "Accountability",
    value: 1,
    detail: "receipt and reference per transaction",
    context: "Every transaction matched for shop & customer.",
    visual: {
      kind: "uptime",
      days: [
        100, 100, 100, 100, 100, 100, 100, 100,
        100, 100, 100, 100, 100, 100, 100, 100,
        100, 100, 100, 100, 100, 100, 100, 100,
      ],
    },
  },
  {
    label: "Regional Reach",
    value: 11,
    detail: "languages to read this site in",
    context: "Designed for local retailers across India.",
    visual: {
      kind: "map",
      points: [
        [72.88, 19.07],
        [77.21, 28.61],
        [80.27, 13.08],
        [88.36, 22.57],
        [77.59, 12.97],
        [78.48, 17.38],
        [75.85, 22.72],
        [75.78, 26.91],
        [80.94, 26.85],
        [76.27, 9.93],
      ],
    },
  },
];
