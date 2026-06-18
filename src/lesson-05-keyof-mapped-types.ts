export type ProjectSummary = {
  id: string;
  name: string;
  taskCount: number;
  isArchived: boolean;
};

// TODO: Lesson 5 - Make this helper key-safe using keyof and indexed access.
export function getField<T, K extends keyof T>(item: T, key: K): T[K] {
  return item[key];
}

export const projectName = getField(
  {
    id: "p1",
    name: "Migration",
    taskCount: 4,
    isArchived: false,
  },
  "name",
);

// TODO: Lesson 5 - Use a Mapped Type to derive keys directly from ProjectSummary.
export type ProjectColumnVisibility = {
  [K in keyof ProjectSummary]: boolean;
};

export const columnConfig: ProjectColumnVisibility = {
  id: false,
  name: true,
  taskCount: true,
  isArchived: false,
};
