export type ProjectSummary = {
  id: string;
  name: string;
  taskCount: number;
  isArchived: boolean;
};

// TODO: Lesson 5 - Make this helper key-safe using keyof and indexed access.
export function getField<T>(item: T, key: string): any {
  return item[key as keyof T];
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
export type ProjectColumnVisibility = any;

export const columnConfig: ProjectColumnVisibility = {
  id: false,
  name: true,
  // taskCount and isArchived are missing
};
