// TODO: Lesson 8 - make this option list immutable and derive Priority from it.
export const PRIORITY_OPTIONS = ["low", "medium", "high"];

export type Priority = "low" | "medium" | "high";

export type PriorityMetadata = Readonly<{
  label: string;
  order: number;
}>;

export const PRIORITY_METADATA: Readonly<Record<Priority, PriorityMetadata>> = {
  low: {
    label: "Low",
    order: 1
  },
  medium: {
    label: "Medium",
    order: 2
  },
  high: {
    label: "High",
    order: 3
  }
};

export function getPriorityLabel(priority: Priority): string {
  return PRIORITY_METADATA[priority].label;
}
