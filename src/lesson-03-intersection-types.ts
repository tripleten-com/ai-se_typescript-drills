export type Item = {
  id: string;
  title: string;
};

export type AuditFields = {
  createdAt: string;
  updatedAt: string;
};

// TODO: Lesson 3 - replace this union with the intersection required for an enriched item.
export type EnrichedItem = Item & AuditFields;

export function enrichItem(item: Item, timestamp: string): EnrichedItem {
  return {
    ...item,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export const enrichedExample = enrichItem(
  { id: "item-1", title: "Planning note" },
  "2026-05-19T12:00:00.000Z",
);

console.log(enrichedExample.title);
