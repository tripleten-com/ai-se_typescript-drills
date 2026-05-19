export type ProjectSummary = {
  id: string;
  name: string;
  taskCount: number;
  isArchived: boolean;
};

// TODO: Lesson 6 - make this helper key-safe with keyof and indexed access types.
export function getField<T>(item: T, key: string): unknown {
  return item[key as keyof T];
}

// TODO: Lesson 6 - derive field names from the source type instead of accepting any string.
export type FieldMetadata<T> = Record<
  string | Extract<keyof T, string>,
  {
    label: string;
    sortable: boolean;
  }
>;

export const projectFieldMetadata: FieldMetadata<ProjectSummary> = {
  id: { label: "ID", sortable: false },
  name: { label: "Name", sortable: true },
  taskCount: { label: "Tasks", sortable: true },
  isArchived: { label: "Archived", sortable: true }
};

export const projectName = getField(
  {
    id: "p1",
    name: "Migration",
    taskCount: 4,
    isArchived: false
  },
  "name"
);
