// TODO: Lesson 7 - Deep freeze this array using as const
export const PRIORITY_OPTIONS = ["low", "medium", "high"] as const;

// TODO: Lesson 7 - Extract this union dynamically from the frozen array above
export type Priority = (typeof PRIORITY_OPTIONS)[number];

export type PriorityMetadata = {
  label: string;
  order: number;
  color?: string;
};

// TODO: Lesson 7 - Remove the explicit : Record annotation and use 'satisfies' instead.
export const PRIORITY_METADATA = {
  low: { label: "Low", order: 1, color: "gray" },
  medium: { label: "Medium", order: 2 },
  high: { label: "High", order: 3, color: "red" },
} satisfies Record<Priority, PriorityMetadata>;

export const lowColor = PRIORITY_METADATA.low.color;
