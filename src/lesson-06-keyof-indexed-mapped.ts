export type ProjectSummary = {
  id: string;
  name: string;
  taskCount: number;
  isArchived: boolean;
};

export function getField<T, K extends keyof T>(item: T, key: K): T[K] {
  return item[key];
}

export type FieldMetadata<T> = {
  [K in keyof T]: {
    label: string;
    sortable: boolean;
  };
};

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
