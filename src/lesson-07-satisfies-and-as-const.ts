// TODO: Lesson 7 - Deep freeze this array using as const
export const PRIORITY_OPTIONS = ["low", "medium", "high"];

// TODO: Lesson 7 - Extract this union dynamically from the frozen array above
export type Priority = "low" | "medium" | "high";

export type PriorityMetadata = {
  label: string;
  order: number;
  color?: string;
};

// TODO: Lesson 7 - Remove the explicit : Record annotation and use 'satisfies' instead.
export const PRIORITY_METADATA: Record<Priority, PriorityMetadata> = {
  low: { label: "Low", order: 1, color: "gray" },
  medium: { label: "Medium", order: 2 },
  high: { label: "High", order: 3, color: "red" },
};

// Because of the strict Record annotation, TypeScript forgets specific details.
// Hover over 'color' below. It says 'string | undefined' even though we clearly provided "gray".
export const lowColor = PRIORITY_METADATA.low.color;
