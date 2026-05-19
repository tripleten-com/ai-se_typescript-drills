export const PRIORITY_OPTIONS = ["low", "medium", "high"] as const;

export type Priority = (typeof PRIORITY_OPTIONS)[number];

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
